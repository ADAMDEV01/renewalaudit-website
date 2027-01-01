# RenewalAudit — Website

> **Know What You're Paying For. Never Miss a Renewal.**

Marketing site for **RenewalAudit**, a one-time contract & subscription audit
service. Premium-minimal B2B design. No database, no auth, no dashboard —
just a fast static site with one form endpoint.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS v4 · Radix UI
(shadcn-style components) · Lucide icons · React Hook Form + Zod · Resend ·
Vercel.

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
| `RESEND_API_KEY` | for the form | Resend API key (email delivery) |
| `CONTACT_TO_EMAIL` | for the form | Inbox that receives audit requests |
| `CONTACT_FROM_EMAIL` | for the form | Verified sender, e.g. `RenewalAudit <requests@yourdomain.com>` |
| `UPSTASH_REDIS_REST_URL` | recommended | Serverless rate limiting (Upstash Redis) |
| `UPSTASH_REDIS_REST_TOKEN` | recommended | Serverless rate limiting (Upstash Redis) |
| `NEXT_PUBLIC_SITE_URL` | recommended | Absolute URL for sitemap/robots/OG tags |

Without the Resend variables the site still builds and runs — submitting the
form shows a clear "email delivery is not configured" error instead of
silently failing.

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
    page.tsx            # homepage (8 sections in order)
    how-it-works/  pricing/  sample-report/  about/  faq/
    request-audit/      # form page (Suspense for ?package= prefill)
    thank-you/          # noindex
    privacy/  terms/     # legal drafts (marked "pending review")
    api/audit-request/  # POST endpoint: honeypot + rate limit + Resend
    sitemap.ts  robots.ts  opengraph-image.tsx  icon.svg
  components/
    layout/             # navbar, footer
    home/               # hero, problem, services, deliverables, process,
                        # sample-preview, pricing-preview, faq-preview, final-cta
    forms/              # audit-request-form (RHF + Zod)
    mockups/            # spreadsheet / calendar / report HTML-CSS mockups
    site/               # logo, section-heading, page-hero, cta-banner
    ui/                 # button, card, accordion, input, textarea, label,
                        # radio-group, badge
  content/              # ALL copy, prices, brand, packages (typed files)
  lib/                  # validations (shared Zod), email, rate-limit, site, utils
scripts/
  generate-samples.mjs  # demo XLSX + PDF generator
public/
  logo.svg
  sample/               # demo downloads (generated, see above)
```

## How the request form works

1. The client form validates with the **same Zod schema** used on the server
   (`src/lib/validations.ts`).
2. `POST /api/audit-request`:
   - rate-limits by IP (Upstash Redis when configured, in-memory fallback in dev),
   - validates the payload again server-side,
   - drops bot submissions silently via a honeypot field,
   - emails the request via Resend (`reply-to` = the requester).
3. The user is redirected to `/thank-you` **only after a successful send** —
   loading and error states are handled inline.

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
- **Contact email** — `admjmhh40@gmail.com` is the current public contact inbox (`src/content/site.ts`).
- **Pricing shared terms** — document counting, accepted files, and
  complexity-fee rules are draft defaults (`src/content/pricing.ts`).
- **Response time** — "1–2 business days" wording (`src/content/request-audit.ts`).
- **Legal** — Privacy Policy and Terms are drafts and need review
  (entity details, retention periods, payment terms, governing law).
- **Language policy** — "English contracts only" wording in the FAQ.
- **NDA policy** — decide whether to offer NDAs (see FAQ TODO).

Search the codebase for `TODO(owner)` to find each decision point.
