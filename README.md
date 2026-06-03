# 3rdDavids Photography — Demo Site

> Built by **3rd Day Technology** · [DM to get this built for your business](https://instagram.com)

A fully functional photography portfolio and inquiry system built to demonstrate what 3rd Day Technology can build for photographers. This is a real, working web application — not a template.

## What This Does

**Public site (`/`):**
- Full-screen hero with scroll parallax
- Masonry portfolio gallery with scroll-triggered animations
- About section with slide-in transitions
- Packages page (Portrait / Family / Wedding tiers)
- Client testimonials
- Inquiry form — client fills it out, gets an **instant confirmation text**, photographer gets an **email notification** with all details

**Admin dashboard (`/admin`):**
- All inquiries in one place with name, event type, date, how they found you
- New vs. Contacted status tracking
- One-click "Mark Contacted" — badge flips green instantly

## The Pitch

Photographers pay $16–32/month for HoneyBook or Dubsado forever. This is **the same system, built for you specifically, under your brand, on your domain. You pay once. You own it.**

No monthly fee. No generic platform. No explaining your workflow to software that wasn't built for you.

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + Framer Motion |
| Database | JSON file store (upgradeable to SQLite/Postgres) |
| SMS | Twilio (mocked in demo) |
| Email | Nodemailer (mocked in demo) |
| Fonts | Playfair Display + Inter (Google Fonts) |

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public site.
Open [http://localhost:3000/admin](http://localhost:3000/admin) for the dashboard.

---

**Built by 3rd Day Technology** — we build tools like this for photographers, lawn care companies, HVAC contractors, and any local service business that's tired of duct-taping together software that doesn't fit. DM us.
