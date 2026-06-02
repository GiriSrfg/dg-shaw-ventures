# D&G Shaw Ventures — Website

A premium, playful corporate consulting site built **mobile-first**, with a React + Tailwind frontend and a small Node/Express backend that emails contact/booking submissions to your inbox.

```
dg-shaw-ventures/
├── frontend/   → React + Vite + Tailwind CSS + Framer Motion (animations & parallax)
└── backend/    → Node + Express + Nodemailer (sends enquiries to your email)
```

---

## 1. Prerequisites
- **Node.js 18+** (includes npm)

---

## 2. Run the backend (email API)

```bash
cd backend
cp .env.example .env       # then edit .env with your SMTP details
npm install
npm run dev                # starts on http://localhost:5000
```

### Setting up email (the important part)
Open `backend/.env` and fill in:

| Variable | What it is |
|---|---|
| `OWNER_EMAIL` | the inbox where enquiries should land (you) |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` | your mail provider's SMTP server |
| `SMTP_USER` / `SMTP_PASS` | the mailbox the site sends *from* |

**Using Gmail (easiest):**
1. Turn on 2-Step Verification on the Google account.
2. Create an **App Password** (Google Account → Security → App passwords).
3. Use:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=youraddress@gmail.com
   SMTP_PASS=the-16-character-app-password
   OWNER_EMAIL=where-you-want-enquiries@gmail.com
   ```
> Other providers (Zoho, Outlook, your domain host, SendGrid, etc.) work the same way — just use their SMTP host/port/credentials.

When a client completes the booking form, you get an email with their details, and they get a friendly auto-reply.

---

## 3. Run the frontend

```bash
cd frontend
npm install
npm run dev                # starts on http://localhost:5173
```

In development, the frontend automatically forwards `/api` calls to the backend on port 5000 (see `vite.config.js`), so no extra config is needed locally.

---

## 4. Build for production

```bash
cd frontend
npm run build              # outputs static files to frontend/dist
```

Set the backend URL before building if the API lives on a different domain:
```bash
# frontend/.env
VITE_API_URL=https://api.yourdomain.com
```

### Deploying
- **Frontend** (`frontend/dist`) → any static host: Netlify, Vercel, Cloudflare Pages, GitHub Pages.
- **Backend** → any Node host: Render, Railway, Fly.io, a VPS, etc.
- On the backend host, set the same `.env` variables, and set `CLIENT_ORIGIN` to your live frontend URL (comma-separate multiple), e.g. `CLIENT_ORIGIN=https://dgshaw.ventures`.

---

## 5. Where to edit things
| You want to change… | Edit |
|---|---|
| Services, stories, metrics, partners, copy | `frontend/src/data/content.js` |
| Brand colours / fonts | `frontend/tailwind.config.js` |
| Hero headline & illustration | `frontend/src/components/Hero.jsx`, `Illustrations.jsx` |
| Logo monogram | `frontend/src/components/Logo.jsx` |
| Booking form steps / fields | `frontend/src/components/BookingModal.jsx` |
| Email content & validation | `backend/routes/contact.js` |

---

## Notes on the build
- **Mobile-first**: every section is laid out for small screens first, with comfortable tap targets, a slide-up bottom-sheet booking modal, 16px inputs (no iOS zoom), and a hamburger menu.
- **Animations**: Framer Motion handles scroll-reveals, staggered hero entrance, hover micro-interactions, the modal spring, and **parallax** on hero/section decorations. All motion respects `prefers-reduced-motion`.
- **Spam protection**: the backend rate-limits submissions and uses a hidden honeypot field.
