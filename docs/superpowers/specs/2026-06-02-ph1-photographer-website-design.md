# PH-1 Photographer Website — Design Spec
**Date:** 2026-06-02
**Project:** `photography/ph1-photographer-website`
**Demo IDs:** PH-8 (portfolio website) + PH-5 (inquiry follow-up) — combined into one demo

---

## Overview

A full photography portfolio website for **3rdDavids Photography** with a live inquiry form that fires an instant confirmation text to the client and an email notification to the photographer the moment someone submits. Built as a Next.js app with premium scroll animations. Designed to film as two separate social posts: one showing the website/packages, one showing the inquiry automation.

---

## Brand & Aesthetic

- **Brand name:** 3rdDavids Photography
- **Style:** Warm & Lifestyle — cream/earth tones, warm browns, inviting
- **Colors:** Background `#f5ede0` → `#edddc8`, accent `#a07850`, text `#2d1f0e`
- **Typography:** Georgia (serif) for headings, sans-serif for body/labels
- **Photos:** Unsplash placeholder images (warm-toned portrait/family photography)

---

## Architecture

**Stack:** Next.js (App Router), TypeScript, Tailwind CSS, GSAP (ScrollTrigger), Framer Motion, better-sqlite3

**Folder structure:**
```
app/
  page.tsx                     main public page (assembles all sections)
  admin/
    page.tsx                   /admin inquiry dashboard (no auth — demo only)
  api/
    inquiries/route.ts         GET (admin list) + POST (submit form)
    inquiries/[id]/route.ts    PATCH (mark contacted)
components/
  Hero.tsx
  Gallery.tsx
  About.tsx
  Packages.tsx
  Testimonials.tsx
  InquiryForm.tsx
  AdminDashboard.tsx
lib/
  db.ts                        SQLite setup + seed
  twilio-mock.ts               fake confirmation text to client
  mailer-mock.ts               fake email to photographer
```

---

## Data Model

**SQLite — one table:**

```sql
CREATE TABLE inquiries (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  name           TEXT NOT NULL,
  phone          TEXT NOT NULL,
  email          TEXT NOT NULL,
  event_type     TEXT NOT NULL,   -- Portrait | Family | Wedding | Newborn
  event_date     TEXT NOT NULL,
  how_they_heard TEXT NOT NULL,
  status         TEXT NOT NULL DEFAULT 'new',  -- new | contacted
  created_at     TEXT NOT NULL
);
```

---

## Page Sections (scroll order)

### 1 — Hero
Full-screen section with a warm portrait photo background (Unsplash). Overlay with:
- Small label: `3RDDAVIDS PHOTOGRAPHY` (spaced caps, accent color)
- Large serif headline: *"Moments worth remembering."*
- Subline: `Families · Weddings · Portraits · Newborn`
- CTA button: "Book a Session" → smooth scrolls to inquiry form

**Animations:** Tagline fades + rises on page load. Background photo has a subtle parallax effect as the user scrolls down.

### 2 — Portfolio Gallery
Masonry grid of 9–12 Unsplash photos (warm-toned family/portrait/wedding shots). Each photo has a soft hover zoom.

**Animations:** Photos stagger-fade in with a slight upward drift as they enter the viewport. Not all at once — each triggers individually.

### 3 — About
Two-column layout: photographer photo (Unsplash placeholder) on left, personal story text on right.

Copy: *"Hi, I'm Sarah — a portrait and wedding photographer based in Dallas. I believe the best photos happen when people forget a camera is there. Whether it's a family afternoon or the biggest day of your life, I'm here to make it feel natural."*

**Animations:** Photo slides in from the left, text slides in from the right as section enters viewport.

### 4 — Packages
Three cards side by side:

| Package | Price | Inclusions | Turnaround |
|---------|-------|------------|------------|
| Portrait Session | $250 | 1 hour · 1 location · 30 edited photos | 7 days |
| Family Session | $375 | 90 min · outdoor location · 50 edited photos | 7 days |
| Wedding | $1,800 | Full day · 2 photographers · 400+ edited photos | 3 weeks |

Each card has a "Book This Package" button → scrolls to inquiry form.

**Animations:** Cards rise up one at a time with a 100ms stagger between each.

### 5 — Testimonials
Three client quotes in warm card style:

- *"She made our whole family feel so comfortable. The photos are beyond anything we expected."* — The Martinez Family
- *"Booked her for our wedding and cried happy tears when we got the gallery."* — Jessica & Aaron
- *"Best decision I made for my senior portraits. She just gets it."* — Maya T.

**Animations:** All three fade in together on scroll.

### 6 — Inquiry Form ★ (PH-5 functionality)
Clean form with warm styling. Fields:
- Name (text)
- Phone (tel)
- Email (email)
- Event Type (dropdown: Portrait / Family / Wedding / Newborn)
- Event Date (date picker)
- How They Heard (dropdown: Google / Instagram / Referral / Other)
- Submit button: "Send My Inquiry"

**Animations:** Form fields slide up softly as section enters viewport. Submit button pulses on hover. On success, form swaps to animated success state.

**Success state:** *"You're all set, [Name]. Check your phone — we just sent you a confirmation text."*

---

## Inquiry Flow (on form submit)

1. `POST /api/inquiries` with form data
2. Insert row into `inquiries` table with `status: "new"`
3. **Mock Twilio** — logs fake text to console, returns fake SID:
   > *"Hi [Name], thanks for reaching out about your [event type] session! I received your message and will be in touch within 24 hours. — 3rdDavids Photography"*
4. **Mock Nodemailer** — logs email body to console:
   - To: photographer (hardcoded demo address)
   - Subject: `New Inquiry — [event type] — [Name]`
   - Body: all form fields formatted cleanly
5. Return success → frontend shows animated success state

---

## Admin Dashboard (`/admin`)

No authentication (demo only). Shows a table of all inquiries:

**Columns:** Name · Event Type · Event Date · How They Heard · Submitted · Status

**Status badges:**
- `New` — amber badge
- `Contacted` — green badge

**Actions:** "Mark Contacted" button on each `New` row → calls `PATCH /api/inquiries/[id]` → badge flips to green in place.

**Filming sequence for PH-5 demo:**
1. Show `/admin` — one pre-seeded inquiry with `New` status
2. Open public site in another tab, fill out inquiry form, submit
3. Switch back to `/admin` — manually refresh the page, new row appears
4. Hit "Mark Contacted" — badge flips green

---

## Mock Services

**`lib/twilio-mock.ts`**
- Generates fake SID: `SM` + 32 random hex chars
- Logs: `[TWILIO MOCK] Sending to {phone}: "{message}" → SID: {sid}`
- Returns: `{ sid, status: "sent" }` — no network calls

**`lib/mailer-mock.ts`**
- Logs full email body to console
- Returns: `{ messageId: "mock-{timestamp}" }` — no SMTP

---

## Seeded Data

`lib/db.ts` seeds one demo inquiry on first run if table is empty:
- Name: Sarah Mitchell · Phone: +1 (555) 203-8847
- Email: sarah.mitchell@email.com
- Event Type: Wedding · Event Date: 2026-08-15
- How They Heard: Instagram · Status: new

---

## Out of Scope (demo only)

- Real Twilio / Nodemailer
- Authentication on `/admin`
- Real-time inquiry updates (admin refreshes manually)
- Booking/payment flow (that's PH-2)
- Contract generation (that's PH-3)
