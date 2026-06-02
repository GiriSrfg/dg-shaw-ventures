import { Router } from "express";
import nodemailer from "nodemailer";

const router = Router();

// Debug: print SMTP environment variables at import time (helpful during startup)
console.log("SMTP_HOST=", process.env.SMTP_HOST);
console.log("SMTP_PORT=", process.env.SMTP_PORT);
console.log("SMTP_USER=", process.env.SMTP_USER);
console.log("DISABLE_EMAIL=", process.env.DISABLE_EMAIL);
console.log("EMAIL_TO=", process.env.EMAIL_TO || process.env.OWNER_EMAIL);

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || ""));
const clean = (v, max = 1000) => String(v ?? "").trim().slice(0, max);
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

function buildTransport() {
  // Preferred defaults for Zoho (production) unless overridden by env
  const host = process.env.SMTP_HOST || "smtp.zoho.in";
  const port = Number(process.env.SMTP_PORT ?? 465);
  // Zoho recommended secure (SSL) on 465
  const secure = typeof process.env.SMTP_SECURE !== "undefined" ? String(process.env.SMTP_SECURE) === "true" : true;

  console.log("Using SMTP config:", { host, port, secure, user: process.env.SMTP_USER ? process.env.SMTP_USER : undefined });

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });

  // Provider-specific name for clearer logs
  const providerName = host && host.toLowerCase().includes("zoho") ? "Zoho" : host || "SMTP";

  // Verify connection configuration immediately — helpful for debugging startup issues.
  transporter.verify((err, success) => {
    if (err) {
      console.error(`${providerName} SMTP ERROR:`, err && err.stack ? err.stack : err);
    } else {
      console.log(`${providerName} SMTP READY`);
    }
  });

  return transporter;
}

router.post("/", async (req, res) => {
  try {
    // Dev override: skip email sending when DISABLE_EMAIL=true (local development)
    if (String(process.env.DISABLE_EMAIL) === "true") {
      console.warn("DISABLE_EMAIL=true — skipping email send (dev mode)");
      return res.json({ ok: true, dev: true, message: "Emails disabled in development." });
    }
    // Early sanity-check: ensure server-side SMTP and recipient email are configured
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || !(process.env.EMAIL_TO || process.env.OWNER_EMAIL)) {
      console.error("Missing SMTP/EMAIL_TO/OWNER_EMAIL environment variables. Check backend/.env");
      return res.status(500).json({ ok: false, error: "Server email not configured." });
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
    const trap = clean(req.body.company_website, 100);

    if (trap) return res.json({ ok: true }); // silently drop bots
    if (!name || !isEmail(email)) {
      return res
        .status(400)
        .json({ ok: false, error: "A valid name and email are required." });
    }

    const transporter = buildTransport();
    const fromName = process.env.FROM_NAME || "Website";
    const fromEmail = process.env.EMAIL_FROM || process.env.SMTP_USER;
    const to = process.env.EMAIL_TO || process.env.OWNER_EMAIL;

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

    // 1) Notify the business
    try {
      await transporter.sendMail({
        from: `"${fromName}" <${fromEmail}>`,
        to,
        replyTo: email,
        subject: `New enquiry — ${name}${services.length ? " · " + services[0] : ""}`,
        html: summary,
      });
    } catch (e) {
      console.error("EMAIL ERROR (notify owner):", e && e.stack ? e.stack : e);
      return res.status(500).json({ ok: false, error: "Could not deliver email. Please try again later." });
    }

    // 2) Friendly auto-reply to the client (best-effort)
    try {
      await transporter.sendMail({
        from: `"D&G Shaw Ventures" <${fromEmail}>`,
        to: email,
        subject: "Thanks — we’ve received your request",
        html: `<p style="font-family:sans-serif">Hi ${esc(name)},</p>
          <p style="font-family:sans-serif">Thanks for reaching out to D&amp;G Shaw Ventures. We've received your request and will get back to you within one business day.</p>
          <p style="font-family:sans-serif">— The D&amp;G Shaw team</p>`,
      });
    } catch (e) {
      console.warn("Auto-reply failed (non-fatal):", e && e.stack ? e.stack : e);
    }

    return res.json({ ok: true });
  } catch (err) {
    // Log full error for debugging (stack or object)
    console.error("Contact error:", err && err.stack ? err.stack : err);
    return res
      .status(500)
      .json({ ok: false, error: "Could not send right now. Please try again." });
  }
});

export default router;
