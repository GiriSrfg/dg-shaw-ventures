import { Router } from "express";
import nodemailer from "nodemailer";

const router = Router();

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || ""));
const clean = (v, max = 1000) => String(v ?? "").trim().slice(0, max);
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

function buildTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE) === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

router.post("/", async (req, res) => {
  try {
    const name = clean(req.body.name, 120);
    const email = clean(req.body.email, 160);
    const phone = clean(req.body.phone, 40);
    const services = Array.isArray(req.body.services)
      ? req.body.services.map((s) => clean(s, 60)).slice(0, 10)
      : [];
    const time = clean(req.body.time, 60);
    const message = clean(req.body.message, 4000);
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
    const to = process.env.OWNER_EMAIL;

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
    await transporter.sendMail({
      from: `"${fromName}" <${process.env.SMTP_USER}>`,
      to,
      replyTo: email,
      subject: `New enquiry — ${name}${services.length ? " · " + services[0] : ""}`,
      html: summary,
    });

    // 2) Friendly auto-reply to the client (best-effort)
    try {
      await transporter.sendMail({
        from: `"D&G Shaw Ventures" <${process.env.SMTP_USER}>`,
        to: email,
        subject: "Thanks — we’ve received your request",
        html: `<p style="font-family:sans-serif">Hi ${esc(name)},</p>
          <p style="font-family:sans-serif">Thanks for reaching out to D&amp;G Shaw Ventures. We've received your request and will get back to you within one business day.</p>
          <p style="font-family:sans-serif">— The D&amp;G Shaw team</p>`,
      });
    } catch (e) {
      console.warn("Auto-reply failed (non-fatal):", e.message);
    }

    return res.json({ ok: true });
  } catch (err) {
    console.error("Contact error:", err.message);
    return res
      .status(500)
      .json({ ok: false, error: "Could not send right now. Please try again." });
  }
});

export default router;
