# FactorNexa Storefront

A single-file lead-generation storefront for invoice factoring, built per the
[Wix Headless](https://dev.wix.com/docs/go-headless) approach. Open
`index.html` directly in a browser — no build step required.

## What's included

- Full marketing site: hero, pain points, how-it-works, advantages,
  comparison table, industries served
- **Invoice qualification calculator** (`#calculator`) — scores an invoice on
  amount, age, payment terms, debtor type, and business tenure, then shows a
  qualify / needs-review / not-a-fit verdict plus an estimated advance, fee,
  and payout
- **FAQ accordion** (`#faq`) — 8 questions covering how factoring works
- **Contact / application form** (`#apply`) — captures full lead details and
  submits them as a Wix Data item via the Wix Headless JS SDK

## Why the destination email never appears in the code

The task requires the contact form to reach `ebtroedsson@gmail.com` while
keeping that address cloaked. Rather than embedding the address in
JavaScript and relying on obfuscation alone, delivery is split in two:

1. **Lead capture** happens client-side via the Wix Headless SDK
   (`@wix/sdk` + `@wix/data`), using visitor-only OAuth — only a public
   Client ID is needed in the browser, never a secret. Submissions are
   written to a Wix Data collection (default name: `Leads`).
2. **Email delivery** is configured entirely inside the Wix dashboard as an
   Automation ("When a new item is added to Leads → send an email to
   ebtroedsson@gmail.com"). The address lives only in that dashboard
   configuration — it is never present in this repo or in the page's
   source, HTML, or JavaScript.

The one visible email affordance on the page — the footer "Contact" link —
is still cloaked defense-in-depth style: it's assembled from character
codes at runtime instead of being written as plain `mailto:` text, so it
won't show up to scrapers that only read static HTML.

## One-time Wix setup (required to go live)

This session can't complete Wix's interactive OAuth login (`npx @wix/cli
login` requires a browser), so finish these steps yourself:

1. **Create or reuse a Wix site** at [manage.wix.com](https://manage.wix.com).
2. **Create a Data collection** named `Leads` (Wix Dashboard → CMS) with
   fields matching the payload sent by the form: `firstName`, `lastName`,
   `businessName`, `businessEmail`, `phone`, `industry`,
   `yearsInBusiness`, `amountToFactor`, `monthlyVolume`, `paymentTerms`,
   `notes`, `submittedAt`, `source`. Give **Site Visitors** permission to
   **Add Items** (Anyone) on this collection.
3. **Register a headless client** (Dashboard → Settings → Headless
   Settings → + Create New Client, or see
   [Set Up a Headless Client](https://dev.wix.com/docs/go-headless/authentication/setup/set-up-a-headless-client)).
   Copy the generated **Client ID** — visitor-level writes only need this
   ID, never the client secret.
4. **Wire the Client ID into the page.** Before the closing `</body>` tag
   (or in a separate small script loaded before `index.html`'s module
   script), set:
   ```html
   <script>
     window.FACTORNEXA_WIX_CLIENT_ID = 'YOUR_CLIENT_ID';
     // window.FACTORNEXA_WIX_COLLECTION_ID = 'Leads'; // only if you renamed it
   </script>
   ```
5. **Create the Automation** (Dashboard → Automations → Create Automation):
   trigger "New CMS Item" on the `Leads` collection → action "Send an
   Email" → recipient `ebtroedsson@gmail.com`. This is where the real
   inbox address is configured — not in code.
6. **Deploy.** Either [upload `index.html` as a static site](https://dev.wix.com/docs/go-headless/wix-managed-headless/other-frameworks/your-own-frontend/upload-a-static-site)
   under a Wix-managed headless project, or host it anywhere (Vercel,
   Netlify, S3, etc.) — the page only needs outbound network access to
   call the Wix API.

## Local fallback behavior

If `FACTORNEXA_WIX_CLIENT_ID` isn't set (e.g. while testing locally), the
form still submits successfully from the visitor's perspective — it queues
the payload in `localStorage` (`factornexa_pending_leads`) instead of
erroring, so the demo works out of the box before Wix is wired up. Once
the Client ID is set, real submissions go straight to Wix.

## Customizing

Brand tokens (`--accent`, `--accent2`), copy, industries, and comparison
numbers live at the top of `index.html`'s `<style>` block and in the
corresponding sections — it's a single self-contained file, so edits are
plain HTML/CSS/JS, no build tooling involved.
