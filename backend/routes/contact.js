import { Router } from "express";
import nodemailer from "nodemailer";

const router = Router();

// Helpers
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || ""));
const clean = (v, max = 1000) => String(v ?? "").trim().slice(0, max);
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// Single transporter instance created from environment variables only
let transporter = null;
function createTransporterFromEnv() {
  const host = process.env.SMTP_HOST;
  const portRaw = process.env.SMTP_PORT;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !portRaw || !user || !pass) {
    transporter = null;
    return null;
  }

  const port = Number(portRaw);
  if (!Number.isFinite(port) || port <= 0) {
    console.error("Invalid SMTP_PORT:", portRaw);
    transporter = null;
    return null;
  }

  // Determine secure: explicit env wins, otherwise derive from port (465 -> true)
  const secure = typeof process.env.SMTP_SECURE !== "undefined" ? String(process.env.SMTP_SECURE) === "true" : port === 465;

  transporter = nodemailer.createTransport({
    host: host,
    port: port,
    secure: secure,
    auth: { user: user, pass: pass },
  });

  return transporter;
}

// Exported helper to verify transporter on server startup
export function verifyTransporter() {
  // Attempt to (re)create transporter now — dotenv should already be loaded
  if (!transporter) createTransporterFromEnv();

  if (!transporter) {
    console.warn("SMTP transporter not configured; skipping verify");
    return;
  }

  // Non-blocking verification: do not await. Log success or warning only.
  transporter
    .verify()
    .then(() => {
      console.log("SMTP Connected Successfully");
    })
    .catch((err) => {
      // Warning only — verification failures should not block startup
      console.warn("SMTP verification warning (non-blocking):", err && err.stack ? err.stack : err);
    });
}

// Send mail with timeout to avoid hanging requests
function sendWithTimeout(mailOptions, timeoutMs = 15000) {
  if (!transporter) return Promise.reject(new Error("SMTP_NOT_CONFIGURED"));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("SMTP_TIMEOUT")), timeoutMs);
    transporter
      .sendMail(mailOptions)
      .then((info) => {
        clearTimeout(timer);
        resolve(info);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

router.post("/", async (req, res) => {
  try {
    // Dev override: skip email sending when DISABLE_EMAIL=true (local development)
    if (String(process.env.DISABLE_EMAIL) === "true") {
      console.warn("DISABLE_EMAIL=true — skipping email send (dev mode)");
      return res.json({ ok: true, dev: true, message: "Emails disabled in development." });
    }

    // Ensure transporter is available (try to create again in case env changed)
    if (!transporter) createTransporterFromEnv();
    if (!transporter) {
      console.error("SMTP not configured; cannot send emails");
      return res.status(500).json({ ok: false, error: "EMAIL_FAILED", details: "SMTP_NOT_CONFIGURED" });
    }

    const name = clean(req.body?.name, 120);
    const email = clean(req.body?.email, 160);
    const phone = clean(req.body?.phone, 40);
    const services = Array.isArray(req.body?.services)
      ? req.body.services.map((s) => clean(s, 60)).slice(0, 10)
      : [];
    const time = clean(req.body?.time, 60);
    const message = clean(req.body?.message, 4000);
    // Honeypot: real users never fill this hidden field
    const trap = clean(req.body?.company_website, 100);

    if (trap) return res.json({ ok: true }); // silently drop bots
    if (!name || !isEmail(email)) {
      return res.status(400).json({ ok: false, error: "A valid name and email are required." });
    }

    const fromName = process.env.FROM_NAME || "Website";
    const fromEmail = process.env.EMAIL_FROM || process.env.SMTP_USER;
    const to = process.env.EMAIL_TO || process.env.OWNER_EMAIL;

    if (!to) {
      console.error("Recipient not configured: EMAIL_TO or OWNER_EMAIL missing");
      return res.status(500).json({ ok: false, error: "EMAIL_FAILED", details: "NO_RECIPIENT" });
    }

    const summary = `
      <h2 style="font-family:sans-serif">New consultation request</h2>
      <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
        <tr><td style="padding:4px 12px 4px 0"><b>Name</b></td><td>${esc(name)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0"><b>Email</b></td><td>${esc(email)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0"><b>Phone</b></td><td>${esc(phone) || "—"}</td></tr>
        <tr><td style="padding:4px 12px 4px 0"><b>Interested in</b></td><td>${esc(services.join(", ")) || "—"}</td></tr>
        <tr><td style="padding:4px 12px 4px 0"><b>Preferred time</b></td><td>${esc(time) || "Flexible"}</td></tr>
      </table>
      <p style="font-family:sans-serif;font-size:14px"><b>Message:</b><br>${esc(message).replace(/\n/g, "<br>") || "—"}</p>
    `;

    // 1) Notify the business (with timeout and error handling)
    try {
      await sendWithTimeout(
        {
          from: `"${fromName}" <${fromEmail}>`,
          to,
          replyTo: email,
          subject: `New enquiry — ${name}${services.length ? " · " + services[0] : ""}`,
          html: summary,
        },
        15000
      );
    } catch (err) {
      console.error("EMAIL ERROR (notify owner):", err && err.stack ? err.stack : err);
      if (err && err.message === "SMTP_TIMEOUT") return res.status(504).json({ ok: false, error: "SMTP_TIMEOUT" });
      return res.status(500).json({ ok: false, error: "EMAIL_FAILED", details: err && err.stack ? err.stack : String(err) });
    }

    // 2) Friendly auto-reply to the client (best-effort)
    try {
      await sendWithTimeout(
        {
          from: `"D&G Shaw Ventures" <${fromEmail}>`,
          to: email,
          subject: "Thanks — we’ve received your request",
          html: `<p style="font-family:sans-serif">Hi ${esc(name)},</p>
            <p style="font-family:sans-serif">Thanks for reaching out to D&amp;G Shaw Ventures. We've received your request and will get back to you within one business day.</p>
            <p style="font-family:sans-serif">— The D&amp;G Shaw team</p>`,
        },
        8000
      );
    } catch (e) {
      console.warn("Auto-reply failed (non-fatal):", e && e.stack ? e.stack : e);
    }

    return res.json({ ok: true });
  } catch (err) {
    // Log full error for debugging (stack or object)
    console.error("Contact error:", err && err.stack ? err.stack : err);
    return res.status(500).json({ ok: false, error: "EMAIL_FAILED", details: err && err.stack ? err.stack : String(err) });
  }
});

export default router;
