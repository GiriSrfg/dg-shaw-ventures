// Load environment variables as early as possible so imported modules can read them
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import contactRouter, { verifyTransporter } from "./routes/contact.js";

// Debug: log the SMTP host and owner email on startup
console.log("SERVER: CLIENT_ORIGIN=", process.env.CLIENT_ORIGIN);
console.log("SERVER: SMTP_HOST=", process.env.SMTP_HOST);
console.log("SERVER: OWNER_EMAIL=", process.env.OWNER_EMAIL);

const app = express();
const PORT = process.env.PORT || 5000;

// CORS: allow the Vercel frontend origin (and restrict methods)
app.use(
  cors({
    origin: "https://dg-shaw-ventures.vercel.app",
    methods: ["GET", "POST", "OPTIONS"],
    credentials: true,
  })
);

app.use(express.json({ limit: "10kb" }));

// Basic abuse protection: max 5 submissions / 10 min / IP
const limiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: "Too many requests. Please try again later." },
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/contact", limiter, contactRouter);

// Verify SMTP transporter on startup (non-fatal)
// Kick off non-blocking SMTP verification, but do not wait for it.
try {
  verifyTransporter();
} catch (e) {
  // ignore — verification runs non-blocking and logs its own warnings
}

app.listen(PORT, () => {
  console.log(`✅ D&G Shaw backend running on http://localhost:${PORT}`);
});
