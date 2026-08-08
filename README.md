# FactorNexa

A production-ready marketing site, lead-generation engine, and client portal for an invoice factoring
brokerage. Built with Next.js (App Router), TypeScript, Tailwind CSS, Prisma, and SQLite.

## What's included

- **Full marketing site** — home, About, a "How Invoice Factoring Works" pillar page (What Is Invoice
  Factoring?, Benefits), an Industries hub with 12 dedicated landing pages (trucking, staffing, healthcare,
  manufacturing, wholesale, government contractors, construction, security, janitorial, oil & gas,
  technology consultants, professional services), Testimonials, a searchable FAQ, Contact, Privacy, and
  Terms.
- **Resources hub** — a 12-article Learning Center, an 8-category Blog (16 posts), 6 Case Studies, and
  downloadable Guides & Checklists (funding checklist, required documents checklist, a complete factoring
  guide, a cash flow guide, a glossary, and a white paper) — all served from typed content modules under
  `lib/content/` that stand in for CMS collections.
- **Qualification Wizard** (`/qualification-wizard`) — a 5-step questionnaire covering business info,
  customer info, existing financing, and funding needs. `lib/qualifyWizard.ts` scores the submission and
  returns a qualification score, funding readiness tier, estimated advance rate range, estimated funding
  amount, risk score, approval probability, recommended factoring program, required documentation, and
  next steps — each explained in plain English. Results are persisted via `/api/qualify`.
- **Funding Calculator** (`/funding-calculator`) — models monthly receivables, average invoice, advance
  rate, and fee into estimated cash today, reserve, fee, and total funding capacity.
- **Lead qualification application** (`/apply`) — posts to `/api/applications`, runs a rules-based scoring
  model (`lib/qualify.ts`) against time-in-business, industry, payment terms, and requested amount, and
  stores the result with a tier (`strong` / `likely` / `manual_review` / `not_qualified`).
- **Contact form** (`/contact`) — posts to `/api/contact`, stores a CRM `Lead` record.
- **Secure customer portal** (`/portal`) — email/password auth (bcrypt, hashed session tokens,
  HttpOnly/SameSite cookies, Node-runtime `proxy.ts` for redirect UX), plus:
  - **Dashboard** — application status, funding summary, recent notifications.
  - **Funding** — every invoice purchased, advance/reserve/fee breakdown, reserve balance outstanding.
  - **Documents** — drag-and-drop upload, stored outside the public web root, served only through an
    ownership-checked route.
  - **Messages** — simple secure two-way messaging with the funding team.
  - **Notifications** — funding events and document requests, with a "mark all as read" action.
  - **Agreements** — download signed facility documents and the current rate sheet.
  - **Profile** — update name, business name, and phone.
- **Automations layer** (`lib/notifications.ts`) — sales notifications, applicant confirmations, CRM
  industry tagging, and pipeline stage assignment, wired into the application, wizard, and contact routes.
  Logs to the console by design; swap in a real ESP/CRM webhook for production.
- **SEO** — `app/sitemap.ts` and `app/robots.ts`, per-page metadata and canonical URLs, Open Graph/Twitter
  card defaults, and JSON-LD (`FinancialService` on every page, `Service` on industry pages, `FAQPage` on
  `/faq`, `Article`/`BlogPosting` on Learning Center and blog posts).

## Getting started

```bash
npm install
cp .env.example .env      # then edit SESSION_SECRET — see below
npm run db:migrate        # creates prisma/dev.db and applies the schema
npm run db:seed           # seeds testimonials, FAQs, and a demo portal account
npm run dev
```

Visit `http://localhost:3000`. Demo portal login: `demo@factornexa.com` / `Demo12345!`.

### Environment variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Prisma datasource. Defaults to local SQLite (`file:./dev.db`). Swap to a Postgres URL for production. |
| `SESSION_SECRET` | Secret used to hash session tokens before storing them. Generate one with `openssl rand -hex 32`. |
| `MAX_UPLOAD_BYTES` | Max document upload size in bytes (default 15MB). |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for metadata, sitemap, and Open Graph tags. |

## Architecture notes

- **Auth** is intentionally hand-rolled instead of pulling in a large auth library: registration and login
  hash passwords with bcrypt, then issue a random 32-byte session token. Only a SHA-256 hash of the token
  is stored in the `Session` table, so a database read alone can't be replayed as a valid cookie. Sessions
  expire after 7 days and are revocable per-row.
- **`proxy.ts`** does the redirect-to-login UX for `/portal/*`, but the authoritative check happens again
  in every server component and API route via `getCurrentUser()` (`lib/session.ts`) — never trust a single
  layer for authorization.
- **Documents** live in `uploads/<userId>/<uuid>.<ext>` outside of `public/`, so they're never reachable by
  a guessed URL. `app/api/documents/[id]/route.ts` checks `document.userId === session.user.id` before
  streaming a file back, and the upload route validates MIME type, extension, and size server-side.
  Agreement downloads (`app/api/agreements/[id]/route.ts`) follow the same ownership-check pattern.
- **Lead scoring** (`lib/qualify.ts` for the short application, `lib/qualifyWizard.ts` for the full wizard)
  is a transparent, rules-based model, not a black box — every score comes with the list of reasons
  behind it, shown to the applicant and in the portal dashboard.
- **Content vs. data**: mostly-static content (industries, Learning Center, blog, case studies, guides)
  lives in typed modules under `lib/content/` — fast, type-checked, and trivially swapped for a real CMS
  or Wix Headless collections later. Operationally dynamic content (testimonials, FAQs, applications,
  qualification results, leads, funding activity, agreements, notifications, messages) lives in Prisma
  models, which is the closer analog to CMS collections that actually need to be created/updated at
  runtime.
- **Automations** (`lib/notifications.ts`) are stubs that log to the console — swap for Postmark/SendGrid
  and a CRM/Slack webhook without touching the calling routes.
- The database ships as SQLite for zero-config local development. For production, point `DATABASE_URL` at
  Postgres/MySQL and swap the `provider` in `prisma/schema.prisma`; no application code changes needed.

## Project structure

```
app/
  page.tsx                          marketing homepage
  about/, contact/, apply/, privacy/, terms/, testimonials/, faq/
  how-it-works/                     pillar page + what-is-invoice-factoring, benefits
  industries/                       index + [slug] dynamic industry landing pages (12)
  funding-calculator/               dedicated calculator page
  qualification-wizard/             5-step wizard page
  resources/                        hub + learning-center, blog, case-studies, guides ([slug] routes)
  api/applications/, api/qualify/, api/contact/    lead capture + scoring endpoints
  api/auth/                         register / login / logout
  api/documents/, api/agreements/[id]/, api/messages/, api/notifications/, api/profile/
  portal/                           dashboard, documents, funding, messages, notifications, agreements, profile
  sitemap.ts, robots.ts             SEO
components/                         marketing sections, portal UI, shared PageHero/CTASection/JsonLd
lib/
  content/                          industries, learningCenter, blog, caseStudies, guides (typed "CMS")
  qualify.ts, qualifyWizard.ts      scoring engines
  notifications.ts                  automation stubs (sales alerts, confirmations, CRM tagging)
  prisma.ts, session.ts, validations.ts, uploads.ts, rateLimit.ts
prisma/schema.prisma                 CMS-style collections: Application, QualificationResult, Lead,
                                      Testimonial, FaqItem, FundingActivity, Agreement, Notification,
                                      Message, Document, User, Session
prisma/seed.ts                       seeds testimonials, FAQs, and a demo portal account with sample data
proxy.ts                             Next.js 16 proxy (redirect UX for /portal/*)
```

## Brand

The FactorNexa mark (document + motion-line "F", navy `#0B2947` / teal `#14B8A6`) is recreated as an
inline SVG component in `components/Logo.tsx` so it stays crisp at any size with no image asset to manage.
