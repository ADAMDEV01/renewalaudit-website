# RenewalAudit — Website

> **Know What You're Paying For. Never Miss a Renewal.**

Marketing site for **RenewalAudit**, a one-time contract & subscription audit
service. Premium-minimal B2B design. No auth, no public dashboard — a fast
site with one form endpoint that stores requests before emailing them.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS v4 · Radix UI
(shadcn-style components) · Lucide icons · React Hook Form + Zod · Resend ·
Upstash Redis · Vercel.

---

## Getting started

```bash
npm install
npm run dev      # also regenerates the demo files in public/sample/
```

Open http://localhost:3000.

> The demo download files (`public/sample/*.pdf` and `*.xlsx`) are
> generated from `scripts/generate-samples.mjs` — they are not committed to
> git. `npm run build` regenerates them automatically, and the `.ics`
> calendar is committed directly.

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you need:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | for emails | Resend API key (email delivery) |
| `CONTACT_TO_EMAIL` | for emails | Inbox receiving internal notifications |
| `CONTACT_FROM_EMAIL` | for emails | Verified sender, e.g. `RenewalAudit <requests@yourdomain.com>` |
| `UPSTASH_REDIS_REST_URL` | production | Request storage + rate limiting (Upstash Redis) |
| `UPSTASH_REDIS_REST_TOKEN` | production | Request storage + rate limiting (Upstash Redis) |
| `NEXT_PUBLIC_SITE_URL` | recommended | Absolute URL for sitemap/robots/OG tags |
| `RESEND_BASE_URL` | testing only | Point the Resend SDK at a mock server locally |

Without the Resend variables the site still builds and runs — submissions
are saved with a reference number and the user sees a clear "saved, email
failed" error instead of a false success.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server (regenerates demo files first) |
| `npm run build` | Production build (regenerates demo files first) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run samples` | Regenerate demo XLSX + PDF in `public/sample/` |

## Project structure

```
src/
  app/                  # one folder per route + api/audit-request/route.ts
    layout.tsx          # navbar + footer + Inter + metadata
    page.tsx            # homepage (hero dashboard, risk, services, previews)
    how-it-works/  pricing/  sample-report/  about/  faq/
    request-audit/      # multi-step form (Suspense for ?package= prefill)
    thank-you/          # noindex, shows reference number (?ref=)
    privacy/  terms/    # legal drafts (marked "pending review")
    api/audit-request/  # POST: honeypot + rate limit + save-first + Resend
    sitemap.ts  robots.ts  opengraph-image.tsx  icon.svg
    loading.tsx  error.tsx  not-found.tsx
  components/
    layout/             # navbar, footer
    home/               # hero, hero-dashboard, problem, risk, services,
                        # deliverables-preview, why-us, security, process,
                        # sample-preview, pricing-preview, faq-preview, final-cta
    forms/              # audit-request-form (6 steps, RHF + Zod)
    mockups/            # spreadsheet / calendar / report mockups
    site/               # logo, section-heading, page-hero, cta-banner,
                        # process-timeline, json-ld
    ui/                 # button, card, accordion, input, textarea, label,
                        # radio-group, badge
  content/              # ALL copy, prices, brand, packages (typed files)
  lib/                  # validations (shared Zod), email, request-store,
                        # rate-limit, site, utils
scripts/
  generate-samples.mjs  # demo XLSX + PDF generator
public/
  logo.svg
  sample/               # demo downloads (generated, see above)
```

## How the request form works

1. The client is a **multi-step form** (company → documents → count → package
   → details → review) with a progress indicator, per-step validation, kept
   answers when going back, package suggestions, conflict warnings, a
   review summary with the price, and a required consent checkbox.
2. `POST /api/audit-request`:
   - rate-limits by IP (Upstash Redis when configured, in-memory fallback in dev),
   - re-validates with the **same Zod schema** as the client,
   - drops bot submissions silently via a honeypot field,
   - **saves the request first** (Upstash Redis, in-memory fallback in dev)
     with a unique reference number (`RA-XXXXXX`) and a status field
     (`New / Quoted / Approved / In Review / Delivered`),
   - then sends two emails via Resend: a designed confirmation to the
     client, and an internal notification to `CONTACT_TO_EMAIL`
     (Reply-To = the client's email).
3. Retries are idempotent: identical payloads within one hour return the
   **same reference** — no duplicate records. If saving succeeds but email
   fails, the status records it, the error says so, and the user can retry.
4. The user is redirected to `/thank-you?ref=RA-XXXXXX` **only after a
   successful send** — loading and error states are handled inline.

Status values are managed in `src/lib/request-store.ts`
(`updateRequestStatus` is ready for a future internal dashboard — no
dashboard is built yet, by design).

## Launch checklist

- [ ] Set real `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (verified sender),
      and confirm `CONTACT_TO_EMAIL`
- [ ] Create Upstash Redis and set both `UPSTASH_*` variables
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the production domain
- [ ] Replace the placeholder contact email in `src/content/site.ts`
- [ ] Decide all `TODO(owner)` business points (see below)
- [ ] Have Privacy Policy + Terms reviewed before launch
- [ ] Import the repo in Vercel, add env vars, deploy
- [ ] Commit `package-lock.json` (not transferable via the GitHub API)

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project → Import** the repo.
3. Add the environment variables from the table above
   (Project → Settings → Environment Variables).
4. Deploy. `npm run build` runs automatically — demo files regenerate on the
   build server.
5. Add your custom domain and set `NEXT_PUBLIC_SITE_URL` to it.

## Open TODOs (draft defaults awaiting owner confirmation)

- **Brand name** — "RenewalAudit" is a temporary name.
- **Contact email** — `hello@renewalaudit.com` is a placeholder
  (`src/content/site.ts`).
- **Pricing shared terms** — document counting, accepted files, deposit
  and complexity-fee rules are draft defaults (`src/content/pricing.ts`).
- **Response time** — "1 business day" wording (`src/content/request-audit.ts`).
- **Legal** — Privacy Policy and Terms are drafts and need review
  (entity details, retention periods, payment terms, governing law).
- **Language policy** — "English contracts only" wording in the FAQ.
- **NDA policy** — decide whether to offer NDAs.
- **Company story** — add real background to the About page.

Search the codebase for `TODO(owner)` to find each decision point.
