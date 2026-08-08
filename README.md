# FactorNexa

A full-stack lead-qualification and client portal site for an invoice factoring brokerage. Built with
Next.js (App Router), TypeScript, Tailwind CSS, Prisma, and SQLite.

## What's included

- **Marketing site** — hero, trust bar, pain points, how-it-works, advantages, factoring vs. bank loan /
  credit card / MCA comparison table, industries served, FAQ.
- **Live fee calculator** — client-side sliders for invoice amount, advance rate, and fee rate with an
  instant breakdown of cash today vs. total payout.
- **Lead qualification application** — a form posts to `/api/applications`, runs a rules-based scoring
  model (`lib/qualify.ts`) against time-in-business, industry, payment terms, and requested amount, and
  stores the result with a tier (`strong` / `likely` / `manual_review` / `not_qualified`).
- **Secure customer portal** (`/portal`) — email/password registration and login, hashed passwords
  (bcrypt), server-side opaque session tokens (not JWTs) stored hashed in the database, HttpOnly/SameSite
  cookies, and a Next.js 16 `proxy.ts` (formerly `middleware.ts`) that runs on the Node.js runtime so it
  can do a real database-backed session check before a request ever reaches a protected page — not just a
  cookie-presence check.
- **Document upload** — drag-and-drop uploader for AR aging reports, sample invoices, incorporation
  certificates, voided checks, and bank statements. Files are stored outside the public web root and are
  only ever served back through an authenticated route that checks the requester owns the document.

## Getting started

```bash
npm install
cp .env.example .env      # then edit SESSION_SECRET — see below
npm run db:migrate        # creates prisma/dev.db and applies the schema
npm run dev
```

Visit `http://localhost:3000`.

### Deploying

See [DEPLOY.md](./DEPLOY.md) for self-hosting on your own infrastructure — Docker Compose or a bare VPS
with systemd + Nginx, including persistent storage and TLS setup.

### Environment variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Prisma datasource. Defaults to local SQLite (`file:./dev.db`). Swap to a Postgres URL for production. |
| `SESSION_SECRET` | Secret used to hash session tokens before storing them. Generate one with `openssl rand -hex 32`. |
| `MAX_UPLOAD_BYTES` | Max document upload size in bytes (default 15MB). |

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
- **Lead scoring** (`lib/qualify.ts`) is a transparent, rules-based model, not a black box — every score
  comes with the list of reasons behind it, shown in the portal dashboard.
- The database ships as SQLite for zero-config local development. For production, point `DATABASE_URL` at
  Postgres/MySQL and swap the `provider` in `prisma/schema.prisma`; no application code changes needed.

## Project structure

```
app/
  page.tsx                 marketing homepage
  api/applications/         lead application + qualification endpoint
  api/auth/                 register / login / logout
  api/documents/             upload / list / download / delete
  portal/                   client portal (login, register, dashboard, documents)
components/                 marketing sections + shared UI
lib/                        prisma client, session/auth, validation, qualification scoring
prisma/schema.prisma        User, Session, Application, Document models
proxy.ts                    Next.js 16 proxy (redirect UX for /portal/*)
```

## Brand

The FactorNexa mark (document + motion-line "F", navy `#0B2947` / teal `#14B8A6`) is recreated as an
inline SVG component in `components/Logo.tsx` so it stays crisp at any size with no image asset to manage.
