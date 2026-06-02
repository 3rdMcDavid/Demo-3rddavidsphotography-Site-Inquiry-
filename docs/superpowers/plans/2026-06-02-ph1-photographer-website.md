# PH-1 Photographer Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium photography portfolio website for 3rdDavids Photography with warm/lifestyle aesthetic, scroll animations, and a live inquiry form that fires a mock confirmation text to the client and a mock email to the photographer.

**Architecture:** Next.js App Router with all sections as 'use client' components using Framer Motion `whileInView` for scroll animations and a custom scroll handler for hero parallax. SQLite via `better-sqlite3` stores inquiries in API routes. A `/admin` page shows all inquiries with a "Mark Contacted" button. No authentication — demo only.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion, better-sqlite3, Google Fonts (Playfair Display + Inter), Jest + ts-jest

---

## File Map

```
app/
  layout.tsx                    fonts, metadata, warm background
  globals.css                   CSS custom properties, base styles
  page.tsx                      assembles all public sections
  admin/
    page.tsx                    inquiry admin dashboard
  api/
    inquiries/
      route.ts                  POST (submit form) + GET (list for admin)
      [id]/
        route.ts                PATCH (mark contacted)
components/
  Hero.tsx                      full-screen, parallax scroll, load animations
  Gallery.tsx                   masonry columns, stagger-fade on scroll
  About.tsx                     split layout, slide-in from sides on scroll
  Packages.tsx                  3 cards, stagger-up on scroll
  Testimonials.tsx              3 quotes, fade-in on scroll
  InquiryForm.tsx               form + submit handler + success state
  AdminTable.tsx                inquiry list + mark contacted
lib/
  types.ts                      Inquiry interface
  db.ts                         SQLite factory + all queries + seed
  twilio-mock.ts                confirmation text builder + mock sender
  mailer-mock.ts                inquiry email builder + mock sender
__tests__/
  lib/db.test.ts
  lib/twilio-mock.test.ts
  lib/mailer-mock.test.ts
data/                           created at runtime — inquiries.db lives here
```

---

## Task 1: Project Scaffold & Dependencies

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.mjs`
- Create: `.gitignore`

- [ ] **Step 1: Create `package.json`**

Run in `photography/ph1-photographer-website/`:

```bash
cat > package.json << 'EOF'
{
  "name": "3rddavids-photography",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "test": "jest"
  },
  "dependencies": {
    "better-sqlite3": "^9.6.0",
    "framer-motion": "^11.11.0",
    "next": "^15.3.3",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.0.0",
    "@types/better-sqlite3": "^7.6.0",
    "@types/jest": "^29.5.0",
    "@types/node": "^20.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "eslint": "^9.0.0",
    "eslint-config-next": "^15.3.3",
    "jest": "^29.7.0",
    "tailwindcss": "^4.0.0",
    "ts-jest": "^29.2.0",
    "typescript": "^5.0.0"
  },
  "jest": {
    "testEnvironment": "node",
    "transform": {
      "^.+\\.tsx?$": ["ts-jest", {}]
    },
    "moduleNameMapper": {
      "^@/(.*)$": "<rootDir>/$1"
    }
  }
}
EOF
```

- [ ] **Step 2: Create `next.config.ts`**

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['better-sqlite3'],
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
};

export default nextConfig;
```

- [ ] **Step 3: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 4: Create `postcss.config.mjs`**

```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
export default config;
```

- [ ] **Step 5: Create `.gitignore`**

```
node_modules/
.next/
data/
.env*
```

- [ ] **Step 6: Install dependencies**

```bash
npm install
```

Expected: `node_modules/` created, no errors.

- [ ] **Step 7: Create minimal `app/` structure so Next.js can start**

Create `app/layout.tsx`:

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
```

Create `app/globals.css`:

```css
@import "tailwindcss";
```

Create `app/page.tsx`:

```tsx
export default function Home() {
  return <main><h1>3rdDavids Photography</h1></main>;
}
```

- [ ] **Step 8: Verify dev server starts**

```bash
npm run dev
```

Open `http://localhost:3000` — should show "3rdDavids Photography" heading with no errors.

- [ ] **Step 9: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js project for ph1-photographer-website"
```

---

## Task 2: Types, Database & Mock Services

**Files:**
- Create: `lib/types.ts`
- Create: `lib/db.ts`
- Create: `lib/twilio-mock.ts`
- Create: `lib/mailer-mock.ts`
- Create: `__tests__/lib/db.test.ts`
- Create: `__tests__/lib/twilio-mock.test.ts`
- Create: `__tests__/lib/mailer-mock.test.ts`

- [ ] **Step 1: Create `lib/types.ts`**

```typescript
export interface Inquiry {
  id: number;
  name: string;
  phone: string;
  email: string;
  event_type: string;
  event_date: string;
  how_they_heard: string;
  status: 'new' | 'contacted';
  created_at: string;
}
```

- [ ] **Step 2: Write failing db tests**

Create `__tests__/lib/db.test.ts`:

```typescript
import { createDb } from '@/lib/db';

describe('db', () => {
  let db: ReturnType<typeof createDb>;

  beforeEach(() => {
    db = createDb(':memory:');
  });

  test('getAllInquiries returns empty array on fresh db', () => {
    expect(db.getAllInquiries()).toEqual([]);
  });

  test('insertInquiry saves and returns the inquiry', () => {
    const inquiry = db.insertInquiry({
      name: 'Jane Doe',
      phone: '+1 (555) 123-4567',
      email: 'jane@test.com',
      event_type: 'Wedding',
      event_date: '2026-09-01',
      how_they_heard: 'Instagram',
    });
    expect(inquiry.id).toBe(1);
    expect(inquiry.name).toBe('Jane Doe');
    expect(inquiry.status).toBe('new');
    expect(inquiry.created_at).toBeTruthy();
  });

  test('markContacted updates status to contacted', () => {
    const inquiry = db.insertInquiry({
      name: 'Jane Doe',
      phone: '+1 (555) 123-4567',
      email: 'jane@test.com',
      event_type: 'Portrait',
      event_date: '2026-07-01',
      how_they_heard: 'Google',
    });
    db.markContacted(inquiry.id);
    const all = db.getAllInquiries();
    expect(all[0].status).toBe('contacted');
  });

  test('seed populates one demo inquiry', () => {
    db.seed();
    const all = db.getAllInquiries();
    expect(all).toHaveLength(1);
    expect(all[0].name).toBe('Sarah Mitchell');
  });

  test('getAllInquiries returns newest first', () => {
    db.insertInquiry({ name: 'A', phone: '1', email: 'a@a.com', event_type: 'Portrait', event_date: '2026-01-01', how_they_heard: 'Google' });
    db.insertInquiry({ name: 'B', phone: '2', email: 'b@b.com', event_type: 'Family', event_date: '2026-02-01', how_they_heard: 'Instagram' });
    const all = db.getAllInquiries();
    expect(all[0].name).toBe('B');
  });
});
```

- [ ] **Step 3: Run db tests — verify they fail**

```bash
npx jest __tests__/lib/db.test.ts
```

Expected: FAIL — `Cannot find module '@/lib/db'`

- [ ] **Step 4: Create `lib/db.ts`**

```typescript
import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import type { Inquiry } from './types';

export function createDb(dbPath: string) {
  if (dbPath !== ':memory:') {
    const dir = path.dirname(dbPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  }

  const raw = new Database(dbPath);

  raw.exec(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      name           TEXT NOT NULL,
      phone          TEXT NOT NULL,
      email          TEXT NOT NULL,
      event_type     TEXT NOT NULL,
      event_date     TEXT NOT NULL,
      how_they_heard TEXT NOT NULL,
      status         TEXT NOT NULL DEFAULT 'new',
      created_at     TEXT NOT NULL
    );
  `);

  return {
    seed() {
      const { c } = raw.prepare('SELECT COUNT(*) as c FROM inquiries').get() as { c: number };
      if (c > 0) return;
      raw.prepare(`
        INSERT INTO inquiries (name, phone, email, event_type, event_date, how_they_heard, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, 'new', ?)
      `).run(
        'Sarah Mitchell', '+1 (555) 203-8847', 'sarah.mitchell@email.com',
        'Wedding', '2026-08-15', 'Instagram', new Date().toISOString()
      );
    },

    getAllInquiries(): Inquiry[] {
      return raw
        .prepare('SELECT * FROM inquiries ORDER BY created_at DESC')
        .all() as Inquiry[];
    },

    insertInquiry(data: {
      name: string; phone: string; email: string;
      event_type: string; event_date: string; how_they_heard: string;
    }): Inquiry {
      const { lastInsertRowid } = raw.prepare(`
        INSERT INTO inquiries (name, phone, email, event_type, event_date, how_they_heard, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, 'new', ?)
      `).run(
        data.name, data.phone, data.email,
        data.event_type, data.event_date, data.how_they_heard,
        new Date().toISOString()
      );
      return raw.prepare('SELECT * FROM inquiries WHERE id = ?').get(lastInsertRowid) as Inquiry;
    },

    markContacted(id: number) {
      raw.prepare("UPDATE inquiries SET status = 'contacted' WHERE id = ?").run(id);
    },
  };
}

const DB_PATH = path.join(process.cwd(), 'data', 'inquiries.db');
export const db = createDb(DB_PATH);
db.seed();
```

- [ ] **Step 5: Run db tests — verify they pass**

```bash
npx jest __tests__/lib/db.test.ts
```

Expected: PASS — 5 tests

- [ ] **Step 6: Write failing mock service tests**

Create `__tests__/lib/twilio-mock.test.ts`:

```typescript
import { buildConfirmationText, generateSid } from '@/lib/twilio-mock';

describe('twilio-mock', () => {
  test('generateSid returns SM + 32 hex chars', () => {
    expect(generateSid()).toMatch(/^SM[0-9a-f]{32}$/);
  });

  test('generateSid is unique', () => {
    const sids = new Set(Array.from({ length: 50 }, generateSid));
    expect(sids.size).toBe(50);
  });

  test('buildConfirmationText includes name and event type', () => {
    const text = buildConfirmationText('Jane', 'Wedding');
    expect(text).toContain('Jane');
    expect(text).toContain('Wedding');
    expect(text).toContain('3rdDavids Photography');
  });
});
```

Create `__tests__/lib/mailer-mock.test.ts`:

```typescript
import { buildInquiryEmail } from '@/lib/mailer-mock';

describe('mailer-mock', () => {
  test('buildInquiryEmail subject contains event type and name', () => {
    const email = buildInquiryEmail({
      name: 'Jane Doe', phone: '555-0001', email: 'jane@test.com',
      event_type: 'Wedding', event_date: '2026-09-01', how_they_heard: 'Google',
    });
    expect(email.subject).toContain('Wedding');
    expect(email.subject).toContain('Jane Doe');
  });

  test('buildInquiryEmail body contains all fields', () => {
    const email = buildInquiryEmail({
      name: 'Jane Doe', phone: '555-0001', email: 'jane@test.com',
      event_type: 'Wedding', event_date: '2026-09-01', how_they_heard: 'Google',
    });
    expect(email.body).toContain('555-0001');
    expect(email.body).toContain('jane@test.com');
    expect(email.body).toContain('2026-09-01');
  });
});
```

- [ ] **Step 7: Create `lib/twilio-mock.ts`**

```typescript
export function generateSid(): string {
  return 'SM' + Array.from({ length: 32 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
}

export function buildConfirmationText(name: string, eventType: string): string {
  return `Hi ${name}, thanks for reaching out about your ${eventType} session! I received your message and will be in touch within 24 hours. — 3rdDavids Photography`;
}

export function mockSendText(phone: string, message: string): { sid: string } {
  const sid = generateSid();
  console.log(`[TWILIO MOCK] → ${phone}: "${message}" (SID: ${sid})`);
  return { sid };
}
```

- [ ] **Step 8: Create `lib/mailer-mock.ts`**

```typescript
interface EmailPayload {
  to: string;
  subject: string;
  body: string;
}

export function buildInquiryEmail(data: {
  name: string; phone: string; email: string;
  event_type: string; event_date: string; how_they_heard: string;
}): EmailPayload {
  return {
    to: 'hello@3rddavidsphotography.com',
    subject: `New Inquiry — ${data.event_type} — ${data.name}`,
    body: [
      'New inquiry received:\n',
      `Name:        ${data.name}`,
      `Phone:       ${data.phone}`,
      `Email:       ${data.email}`,
      `Event:       ${data.event_type}`,
      `Date:        ${data.event_date}`,
      `Heard via:   ${data.how_they_heard}`,
    ].join('\n'),
  };
}

export function mockSendEmail(email: EmailPayload): { messageId: string } {
  const messageId = `mock-${Date.now()}`;
  console.log(`[MAILER MOCK] To: ${email.to}`);
  console.log(`[MAILER MOCK] Subject: ${email.subject}`);
  console.log(`[MAILER MOCK] Body:\n${email.body}`);
  return { messageId };
}
```

- [ ] **Step 9: Run all tests — verify they pass**

```bash
npx jest
```

Expected: PASS — 10 tests across 3 files

- [ ] **Step 10: Commit**

```bash
git add lib/ __tests__/
git commit -m "feat: add types, db, and mock services with tests"
```

---

## Task 3: API Routes

**Files:**
- Create: `app/api/inquiries/route.ts`
- Create: `app/api/inquiries/[id]/route.ts`

- [ ] **Step 1: Create `app/api/inquiries/route.ts`**

```typescript
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { buildConfirmationText, mockSendText } from '@/lib/twilio-mock';
import { buildInquiryEmail, mockSendEmail } from '@/lib/mailer-mock';

export async function GET() {
  const inquiries = db.getAllInquiries();
  return NextResponse.json(inquiries);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, phone, email, event_type, event_date, how_they_heard } = body;

  if (!name?.trim() || !phone?.trim() || !email?.trim() || !event_type || !event_date || !how_they_heard) {
    return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
  }

  const inquiry = db.insertInquiry({
    name: name.trim(), phone: phone.trim(), email: email.trim(),
    event_type, event_date, how_they_heard,
  });

  mockSendText(phone.trim(), buildConfirmationText(name.trim(), event_type));
  mockSendEmail(buildInquiryEmail({ name: name.trim(), phone: phone.trim(), email: email.trim(), event_type, event_date, how_they_heard }));

  return NextResponse.json({ success: true, inquiry }, { status: 201 });
}
```

- [ ] **Step 2: Create `app/api/inquiries/[id]/route.ts`**

```typescript
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function PATCH(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  db.markContacted(Number(id));
  return NextResponse.json({ success: true });
}
```

- [ ] **Step 3: Verify API with dev server**

```bash
npm run dev
```

In a separate terminal:

```bash
curl -X POST http://localhost:3000/api/inquiries \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","phone":"555-1234","email":"t@t.com","event_type":"Wedding","event_date":"2026-08-01","how_they_heard":"Google"}'
```

Expected: `{"success":true,"inquiry":{...}}` and two mock log lines in the Next.js terminal.

- [ ] **Step 4: Commit**

```bash
git add app/api/
git commit -m "feat: add inquiry API routes (POST, GET, PATCH)"
```

---

## Task 4: Global Styles & Layout

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Replace `app/layout.tsx`**

```tsx
import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '3rdDavids Photography',
  description: 'Portraits, weddings, and family sessions — Dallas, TX',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Replace `app/globals.css`**

```css
@import "tailwindcss";

:root {
  --color-warm-bg: #f5ede0;
  --color-warm-bg-alt: #edddc8;
  --color-accent: #a07850;
  --color-accent-dark: #7a5c3a;
  --color-text: #2d1f0e;
  --color-muted: #7a5c3a;
}

*, *::before, *::after { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--color-warm-bg);
  color: var(--color-text);
  font-family: var(--font-body), sans-serif;
}

.font-heading { font-family: var(--font-heading), Georgia, serif; }

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--color-accent); border-radius: 2px; }
```

- [ ] **Step 3: Verify layout**

```bash
npm run dev
```

Open `http://localhost:3000` — background should be warm cream (#f5ede0), body text visible.

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx app/globals.css
git commit -m "feat: global styles with warm palette and Google Fonts"
```

---

## Task 5: Hero Section

**Files:**
- Create: `components/Hero.tsx`

- [ ] **Step 1: Create `components/Hero.tsx`**

```tsx
'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden flex items-center justify-center">
      {/* Parallax background */}
      <div ref={bgRef} className="absolute inset-0 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=85"
          alt="Wedding couple in golden light"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-amber-200/75 text-xs tracking-[0.35em] uppercase mb-5"
        >
          3rdDavids Photography
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-5xl md:text-7xl text-white leading-[1.1] mb-6"
        >
          Moments worth<br />remembering.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="text-white/60 text-sm tracking-[0.2em] mb-10"
        >
          Families · Weddings · Portraits · Newborn
        </motion.p>

        <motion.a
          href="#inquire"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="inline-block border border-white/60 text-white text-xs tracking-[0.2em] uppercase px-8 py-3.5 hover:bg-white hover:text-[var(--color-text)] transition-all duration-300"
        >
          Book a Session
        </motion.a>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-white/30"
        />
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Add Hero to `app/page.tsx` and verify**

```tsx
import Hero from '@/components/Hero';

export default function Home() {
  return (
    <main>
      <Hero />
    </main>
  );
}
```

Open `http://localhost:3000` — full-screen hero with photo, tagline fades in, scroll down to see parallax.

- [ ] **Step 3: Commit**

```bash
git add components/Hero.tsx app/page.tsx
git commit -m "feat: Hero section with parallax and load animations"
```

---

## Task 6: Gallery Section

**Files:**
- Create: `components/Gallery.tsx`

- [ ] **Step 1: Create `components/Gallery.tsx`**

```tsx
'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

const PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80', alt: 'Portrait session', h: 480 },
  { src: 'https://images.unsplash.com/photo-1511895426328-dc8714191011?w=600&q=80', alt: 'Family outdoor', h: 380 },
  { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80', alt: 'Wedding ceremony', h: 420 },
  { src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80', alt: 'Close-up portrait', h: 500 },
  { src: 'https://images.unsplash.com/photo-1504703395950-b89145a5425b?w=600&q=80', alt: 'Outdoor portrait', h: 360 },
  { src: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=600&q=80', alt: 'Portrait in nature', h: 460 },
  { src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&q=80', alt: 'Couple session', h: 380 },
  { src: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&q=80', alt: 'Family with kids', h: 400 },
  { src: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=600&q=80', alt: 'Wedding portrait', h: 440 },
];

export default function Gallery() {
  return (
    <section className="py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[var(--color-accent)] text-xs tracking-[0.3em] uppercase mb-3">Portfolio</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[var(--color-text)]">The Work</h2>
        </motion.div>

        <div className="columns-2 md:columns-3 gap-4">
          {PHOTOS.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="mb-4 break-inside-avoid overflow-hidden group"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={600}
                height={photo.h}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add Gallery to `app/page.tsx`**

```tsx
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';

export default function Home() {
  return (
    <main>
      <Hero />
      <Gallery />
    </main>
  );
}
```

- [ ] **Step 3: Verify scroll animation**

Open `http://localhost:3000`, scroll to gallery — photos should stagger-fade in as they enter viewport.

- [ ] **Step 4: Commit**

```bash
git add components/Gallery.tsx app/page.tsx
git commit -m "feat: Gallery section with masonry layout and stagger-fade"
```

---

## Task 7: About Section

**Files:**
- Create: `components/About.tsx`

- [ ] **Step 1: Create `components/About.tsx`**

```tsx
'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function About() {
  return (
    <section className="py-28 px-6" style={{ background: 'var(--color-warm-bg)' }}>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <Image
            src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
            alt="Photographer Sarah"
            width={600}
            height={750}
            className="w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[var(--color-accent)] text-xs tracking-[0.3em] uppercase mb-4">About</p>
          <h2 className="font-heading text-4xl text-[var(--color-text)] leading-tight mb-6">
            Hi, I'm Sarah.
          </h2>
          <div className="w-10 h-px bg-[var(--color-accent)] mb-8" />
          <p className="text-[var(--color-muted)] leading-relaxed mb-5">
            I'm a portrait and wedding photographer based in Dallas. I believe the best photos happen when people forget a camera is there — when a family is just being a family, when a couple is lost in each other.
          </p>
          <p className="text-[var(--color-muted)] leading-relaxed mb-8">
            Whether it's a Sunday afternoon in the park or the biggest day of your life, I'm here to make it feel natural, unhurried, and entirely yours.
          </p>
          <a
            href="#inquire"
            className="inline-block text-[var(--color-accent)] text-sm tracking-[0.15em] uppercase border-b border-[var(--color-accent)] pb-0.5 hover:text-[var(--color-text)] hover:border-[var(--color-text)] transition-colors"
          >
            Let's work together →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add About to `app/page.tsx`**

```tsx
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import About from '@/components/About';

export default function Home() {
  return (
    <main>
      <Hero />
      <Gallery />
      <About />
    </main>
  );
}
```

- [ ] **Step 3: Verify slide-in animation**

Scroll to the About section — photo should slide in from the left, text from the right, meeting in the center.

- [ ] **Step 4: Commit**

```bash
git add components/About.tsx app/page.tsx
git commit -m "feat: About section with slide-in scroll animation"
```

---

## Task 8: Packages Section

**Files:**
- Create: `components/Packages.tsx`

- [ ] **Step 1: Create `components/Packages.tsx`**

```tsx
'use client';
import { motion } from 'framer-motion';

const PACKAGES = [
  {
    name: 'Portrait Session',
    price: '$250',
    inclusions: ['1 hour · 1 location', '30 fully edited photos', 'Online gallery delivery', 'Print release included'],
    turnaround: '7 days',
    cta: 'Book Portrait',
  },
  {
    name: 'Family Session',
    price: '$375',
    inclusions: ['90 minutes · outdoor location', '50 fully edited photos', 'Online gallery delivery', 'Up to 8 family members'],
    turnaround: '7 days',
    cta: 'Book Family',
    featured: true,
  },
  {
    name: 'Wedding',
    price: '$1,800',
    inclusions: ['Full day coverage', '2 photographers', '400+ edited photos', 'Engagement session included'],
    turnaround: '3 weeks',
    cta: 'Book Wedding',
  },
];

export default function Packages() {
  return (
    <section className="py-28 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[var(--color-accent)] text-xs tracking-[0.3em] uppercase mb-3">Investment</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[var(--color-text)]">Sessions & Packages</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={`p-8 flex flex-col ${
                pkg.featured
                  ? 'bg-[var(--color-text)] text-white'
                  : 'bg-[var(--color-warm-bg)] text-[var(--color-text)]'
              }`}
            >
              <p className={`text-xs tracking-[0.2em] uppercase mb-2 ${pkg.featured ? 'text-amber-300' : 'text-[var(--color-accent)]'}`}>
                {pkg.name}
              </p>
              <p className={`font-heading text-4xl mb-1 ${pkg.featured ? 'text-white' : 'text-[var(--color-text)]'}`}>
                {pkg.price}
              </p>
              <p className={`text-xs mb-6 ${pkg.featured ? 'text-white/50' : 'text-[var(--color-muted)]'}`}>
                {pkg.turnaround} delivery
              </p>
              <div className={`w-8 h-px mb-6 ${pkg.featured ? 'bg-amber-300/50' : 'bg-[var(--color-accent)]/30'}`} />
              <ul className="space-y-2.5 flex-1 mb-8">
                {pkg.inclusions.map(item => (
                  <li key={item} className={`text-sm flex gap-2 ${pkg.featured ? 'text-white/80' : 'text-[var(--color-muted)]'}`}>
                    <span className={pkg.featured ? 'text-amber-300' : 'text-[var(--color-accent)]'}>—</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="#inquire"
                className={`text-center text-xs tracking-[0.2em] uppercase py-3 border transition-colors ${
                  pkg.featured
                    ? 'border-white/40 text-white hover:bg-white hover:text-[var(--color-text)]'
                    : 'border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white'
                }`}
              >
                {pkg.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add Packages to `app/page.tsx`**

```tsx
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Packages from '@/components/Packages';

export default function Home() {
  return (
    <main>
      <Hero />
      <Gallery />
      <About />
      <Packages />
    </main>
  );
}
```

- [ ] **Step 3: Verify stagger animation**

Scroll to packages — three cards should rise up one at a time with 120ms stagger.

- [ ] **Step 4: Commit**

```bash
git add components/Packages.tsx app/page.tsx
git commit -m "feat: Packages section with 3 tiers and stagger-up animation"
```

---

## Task 9: Testimonials Section

**Files:**
- Create: `components/Testimonials.tsx`

- [ ] **Step 1: Create `components/Testimonials.tsx`**

```tsx
'use client';
import { motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    quote: "She made our whole family feel so comfortable. The photos are beyond anything we expected — we couldn't stop crying when the gallery came in.",
    name: 'The Martinez Family',
    session: 'Family Session',
  },
  {
    quote: "We booked Sarah for our wedding and it was the best decision we made. She disappeared into the background and captured moments we didn't even know were happening.",
    name: 'Jessica & Aaron',
    session: 'Wedding',
  },
  {
    quote: "Best decision I made for my senior portraits. She just gets it. I felt like myself the whole time, and the photos actually look like me.",
    name: 'Maya T.',
    session: 'Portrait Session',
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 px-6" style={{ background: 'var(--color-warm-bg-alt)' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[var(--color-accent)] text-xs tracking-[0.3em] uppercase mb-3">Kind Words</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[var(--color-text)]">What Clients Say</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="bg-white p-8"
            >
              <p className="text-[var(--color-accent)] text-3xl font-heading mb-4 leading-none">"</p>
              <p className="text-[var(--color-muted)] leading-relaxed mb-6 text-sm">{t.quote}</p>
              <div className="w-6 h-px bg-[var(--color-accent)]/40 mb-4" />
              <p className="text-[var(--color-text)] font-semibold text-sm">{t.name}</p>
              <p className="text-[var(--color-accent)] text-xs tracking-widest uppercase mt-1">{t.session}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add Testimonials to `app/page.tsx`**

```tsx
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Packages from '@/components/Packages';
import Testimonials from '@/components/Testimonials';

export default function Home() {
  return (
    <main>
      <Hero />
      <Gallery />
      <About />
      <Packages />
      <Testimonials />
    </main>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/Testimonials.tsx app/page.tsx
git commit -m "feat: Testimonials section with fade-in animation"
```

---

## Task 10: Inquiry Form Section

**Files:**
- Create: `components/InquiryForm.tsx`

- [ ] **Step 1: Create `components/InquiryForm.tsx`**

```tsx
'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.07 },
  }),
};

export default function InquiryForm() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '',
    event_type: '', event_date: '', how_they_heard: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Submission failed');
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = 'w-full bg-white border border-[var(--color-accent)]/20 text-[var(--color-text)] px-4 py-3 text-sm placeholder-[var(--color-muted)]/50 outline-none focus:border-[var(--color-accent)] transition-colors';
  const labelClass = 'block text-[var(--color-accent)] text-xs tracking-[0.15em] uppercase mb-2';

  return (
    <section id="inquire" className="py-28 px-6 bg-white">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-[var(--color-accent)] text-xs tracking-[0.3em] uppercase mb-3">Let's Connect</p>
          <h2 className="font-heading text-4xl md:text-5xl text-[var(--color-text)] mb-4">Book a Session</h2>
          <p className="text-[var(--color-muted)] text-sm">
            Fill out the form below and you'll hear from me within 24 hours.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center py-16 px-8 bg-[var(--color-warm-bg)]"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.1 }}
                className="w-14 h-14 rounded-full bg-[var(--color-accent)] flex items-center justify-center mx-auto mb-6"
              >
                <span className="text-white text-2xl">✓</span>
              </motion.div>
              <h3 className="font-heading text-2xl text-[var(--color-text)] mb-3">
                You're all set, {form.name.split(' ')[0]}.
              </h3>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                Check your phone — I just sent you a confirmation text.<br />
                I'll be in touch within 24 hours.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {[
                { field: 'name', label: 'Your Name', type: 'text', placeholder: 'Full name', i: 0 },
                { field: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+1 (555) 000-0000', i: 1 },
                { field: 'email', label: 'Email Address', type: 'email', placeholder: 'you@email.com', i: 2 },
              ].map(({ field, label, type, placeholder, i }) => (
                <motion.div key={field} custom={i} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                  <label className={labelClass}>{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={(form as Record<string, string>)[field]}
                    onChange={set(field)}
                    required
                    className={inputClass}
                  />
                </motion.div>
              ))}

              <motion.div custom={3} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <label className={labelClass}>Session Type</label>
                <select value={form.event_type} onChange={set('event_type')} required className={inputClass}>
                  <option value="">Select a session type</option>
                  {['Portrait', 'Family', 'Wedding', 'Newborn'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </motion.div>

              <motion.div custom={4} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <label className={labelClass}>Ideal Date</label>
                <input
                  type="date"
                  value={form.event_date}
                  onChange={set('event_date')}
                  required
                  className={inputClass}
                />
              </motion.div>

              <motion.div custom={5} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <label className={labelClass}>How Did You Find Me?</label>
                <select value={form.how_they_heard} onChange={set('how_they_heard')} required className={inputClass}>
                  <option value="">Select one</option>
                  {['Google', 'Instagram', 'Referral', 'Other'].map(h => (
                    <option key={h} value={h}>{h}</option>
                  ))}
                </select>
              </motion.div>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <motion.div custom={6} variants={fieldVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <motion.button
                  type="submit"
                  disabled={submitting}
                  whileHover={{ scale: submitting ? 1 : 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full bg-[var(--color-text)] text-white text-xs tracking-[0.2em] uppercase py-4 hover:bg-[var(--color-accent)] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Sending…' : 'Send My Inquiry'}
                </motion.button>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add InquiryForm to `app/page.tsx`**

```tsx
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Packages from '@/components/Packages';
import Testimonials from '@/components/Testimonials';
import InquiryForm from '@/components/InquiryForm';

export default function Home() {
  return (
    <main>
      <Hero />
      <Gallery />
      <About />
      <Packages />
      <Testimonials />
      <InquiryForm />
    </main>
  );
}
```

- [ ] **Step 3: Test the full inquiry flow**

With dev server running:
1. Scroll to the form, fill in all fields
2. Hit "Send My Inquiry"
3. Verify success state animates in with the client's name
4. Check the Next.js terminal — should see two mock log lines (Twilio + Mailer)
5. Call `GET /api/inquiries` — new entry should appear with `status: "new"`

- [ ] **Step 4: Commit**

```bash
git add components/InquiryForm.tsx app/page.tsx
git commit -m "feat: Inquiry form with animated fields, submit flow, and success state"
```

---

## Task 11: Admin Dashboard

**Files:**
- Create: `app/admin/page.tsx`
- Create: `components/AdminTable.tsx`

- [ ] **Step 1: Create `components/AdminTable.tsx`**

```tsx
'use client';
import { useState } from 'react';
import type { Inquiry } from '@/lib/types';

export default function AdminTable({ initialInquiries }: { initialInquiries: Inquiry[] }) {
  const [inquiries, setInquiries] = useState(initialInquiries);

  async function markContacted(id: number) {
    await fetch(`/api/inquiries/${id}`, { method: 'PATCH' });
    setInquiries(prev =>
      prev.map(inq => inq.id === id ? { ...inq, status: 'contacted' } : inq)
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-700">
            {['Name', 'Event', 'Date', 'How They Found You', 'Submitted', 'Status', ''].map(h => (
              <th key={h} className="text-left text-slate-400 text-xs uppercase tracking-wider pb-3 pr-4 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {inquiries.map(inq => (
            <tr key={inq.id} className="hover:bg-slate-800/40 transition-colors">
              <td className="py-4 pr-4">
                <p className="text-slate-100 font-medium">{inq.name}</p>
                <p className="text-slate-500 text-xs">{inq.phone}</p>
              </td>
              <td className="py-4 pr-4 text-slate-300">{inq.event_type}</td>
              <td className="py-4 pr-4 text-slate-300">{inq.event_date}</td>
              <td className="py-4 pr-4 text-slate-300">{inq.how_they_heard}</td>
              <td className="py-4 pr-4 text-slate-500 text-xs">
                {new Date(inq.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </td>
              <td className="py-4 pr-4">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  inq.status === 'new'
                    ? 'bg-amber-400/15 text-amber-400'
                    : 'bg-green-400/15 text-green-400'
                }`}>
                  {inq.status === 'new' ? 'New' : 'Contacted'}
                </span>
              </td>
              <td className="py-4">
                {inq.status === 'new' && (
                  <button
                    onClick={() => markContacted(inq.id)}
                    className="text-xs text-slate-400 hover:text-slate-100 border border-slate-700 hover:border-slate-500 rounded px-3 py-1.5 transition-colors whitespace-nowrap"
                  >
                    Mark Contacted
                  </button>
                )}
              </td>
            </tr>
          ))}
          {inquiries.length === 0 && (
            <tr>
              <td colSpan={7} className="py-12 text-center text-slate-500 text-sm">
                No inquiries yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
```

- [ ] **Step 2: Create `app/admin/page.tsx`**

```tsx
import { db } from '@/lib/db';
import AdminTable from '@/components/AdminTable';

export const dynamic = 'force-dynamic';

export default function AdminPage() {
  const inquiries = db.getAllInquiries();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-slate-500 text-xs tracking-widest uppercase mb-1">3rdDavids Photography</p>
          <h1 className="text-2xl font-bold text-slate-100">Inquiry Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">
            {inquiries.filter(i => i.status === 'new').length} new · {inquiries.length} total
          </p>
        </div>

        <div className="bg-slate-900 rounded-xl p-6">
          <AdminTable initialInquiries={inquiries} />
        </div>

        <p className="text-slate-700 text-xs text-center mt-8">
          Refresh the page to load new submissions · <a href="/" className="hover:text-slate-500 underline">View public site</a>
        </p>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Test admin dashboard filming flow**

1. Open `http://localhost:3000/admin` — seeded inquiry (Sarah Mitchell) visible with `New` badge
2. Open `http://localhost:3000` in another tab, fill out the inquiry form, submit
3. Refresh `/admin` — new row appears with `New` badge
4. Click "Mark Contacted" — badge flips to green in place without page reload
5. Check stats line updates: "1 new · 2 total"

- [ ] **Step 4: Commit**

```bash
git add app/admin/ components/AdminTable.tsx
git commit -m "feat: admin dashboard with inquiry list and mark-contacted"
```

---

## Task 12: Footer & Final Polish

**Files:**
- Modify: `app/page.tsx` (add footer)
- Verify full scroll experience end-to-end

- [ ] **Step 1: Add footer to `app/page.tsx`**

```tsx
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import About from '@/components/About';
import Packages from '@/components/Packages';
import Testimonials from '@/components/Testimonials';
import InquiryForm from '@/components/InquiryForm';

export default function Home() {
  return (
    <main>
      <Hero />
      <Gallery />
      <About />
      <Packages />
      <Testimonials />
      <InquiryForm />
      <footer className="bg-[var(--color-text)] text-white/40 py-8 text-center text-xs tracking-widest uppercase">
        © 2026 3rdDavids Photography · Dallas, TX
      </footer>
    </main>
  );
}
```

- [ ] **Step 2: Full visual walkthrough — filming sequence**

Walk through the complete demo filming sequence from the spec:

**Website demo (PH-8 post):**
1. Load `http://localhost:3000` — hero fades in, tagline animates
2. Scroll down — gallery photos stagger in
3. Scroll to About — photo slides from left, text from right
4. Scroll to Packages — three cards rise up in sequence
5. Scroll to Testimonials — three quotes fade in
6. Scroll to Inquiry form — fields slide up softly

**Inquiry automation demo (PH-5 post):**
1. Scroll to inquiry form, fill in all fields
2. Hit "Send My Inquiry"
3. Show success state animating in ("You're all set, [Name]. Check your phone.")
4. Switch tab to `/admin` — refresh — new row appears with `New` badge
5. Hit "Mark Contacted" — badge flips green

- [ ] **Step 3: Run all tests one final time**

```bash
npx jest
```

Expected: PASS — 10 tests across 3 files

- [ ] **Step 4: Final commit**

```bash
git add app/page.tsx
git commit -m "feat: add footer, complete ph1-photographer-website"
```
