// Load environment variables as early as possible so imported modules can read them
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import contactRouter from "./routes/contact.js";

// Debug: log the SMTP host and owner email on startup
console.log("SERVER: CLIENT_ORIGIN=", process.env.CLIENT_ORIGIN);
console.log("SERVER: SMTP_HOST=", process.env.SMTP_HOST);
console.log("SERVER: OWNER_EMAIL=", process.env.OWNER_EMAIL);

const app = express();
const PORT = process.env.PORT || 5000;

// Allow one or more comma-separated origins
const origins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, cb) => {
      // allow tools like curl/postman (no origin) and whitelisted origins
      if (!origin || origins.includes(origin)) return cb(null, true);
      return cb(new Error("Not allowed by CORS"));
    },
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

app.listen(PORT, () => {
  console.log(`✅ D&G Shaw backend running on http://localhost:${PORT}`);
});
