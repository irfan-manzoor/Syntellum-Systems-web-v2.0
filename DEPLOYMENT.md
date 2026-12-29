# Syntellum Systems — Hostinger Premium Deployment Guide

## 1. Architecture Summary

- **Stack**: React 19 + TypeScript + Vite 8 + Tailwind CSS v4
- **Static Pre-Rendering**: Every canonical route and `404.html` is pre-rendered with full semantic HTML via Vite SSR (`src/entry-server.tsx` → `scripts/prerender-seo.mjs`) at build time, then progressively hydrated on the client (`hydrateRoot`).
- **Practices**: Exactly two customer-facing practices (`AI Consultancy` at `/ai-consultancy` and `AI Engineering` at `/ai-engineering`). Technology Resource Augmentation has been removed everywhere and permanently 301-redirected to `/ai-engineering`.
- **Hosting Target**: Hostinger Premium shared hosting (Apache/LiteSpeed + PHP). No Node.js server required at runtime.

## 2. Build Steps

```bash
npm install
npm run lint
npm run build
```

The `npm run build` pipeline automatically:
1. Generates `public/sitemap.xml` (canonical indexable URLs only).
2. Builds optimized client assets into `dist/`.
3. Builds temporary SSR bundle into `dist-ssr/`.
4. Injects complete pre-rendered React HTML, route-specific titles, descriptions, canonicals, OpenGraph/Twitter tags, and JSON-LD into `dist/`:
   - `index.html`
   - `ai-consultancy.html`
   - `ai-engineering.html`
   - `industries.html`
   - `approach.html`
   - `insights.html`
   - `about.html`
   - `privacy.html`
   - `contact.html`
   - `404.html` (`noindex, nofollow`)
5. Deletes temporary `dist-ssr/`.

## 3. Uploading to Hostinger Premium

1. Open **Hostinger hPanel → File Manager** (or connect via SFTP).
2. Navigate to `public_html/`.
3. Remove old deployment files (back up first if needed).
4. Upload the **contents** of `dist/` directly into `public_html/` (ensure hidden file `.htaccess` is included!).
   - Do **not** upload `src/`, `scripts/`, `node_modules/`, `package.json`, `.env`, or `DEPLOYMENT.md`.
5. Confirm file permissions: directories `0755`, static files & `contact.php` `0644`.

## 4. Email & Domain Authentication Checks (Required on Live Host)

`public/contact.php` sends enquiries to `info@syntellum.si` with sender envelope `noreply@syntellum.si`. Before relying on live form delivery:
1. Ensure a mailbox or alias for `noreply@syntellum.si` (and `info@syntellum.si`) exists on Hostinger Email.
2. Verify DNS records in Hostinger DNS Zone:
   - **SPF**: includes Hostinger mail servers (e.g. `v=spf1 include:_spf.mail.hostinger.com ~all`).
   - **DKIM**: enabled in Hostinger Email settings.
   - **DMARC**: `_dmarc.syntellum.si` policy configured (start with `p=none` monitoring, move to `p=quarantine`).
3. Confirm PHP `mail()` is enabled and submit a real test enquiry via `https://syntellum.si/contact`.

## 5. Post-Launch Verification Checklist (Live Hostinger)

Run these checks against `https://syntellum.si` after upload:
- `http://syntellum.si/` → `301` to `https://syntellum.si/`
- `https://www.syntellum.si/` → `301` to `https://syntellum.si/`
- `https://syntellum.si/services/technology-resource-augmentation` → `301` to `https://syntellum.si/ai-engineering`
- `https://syntellum.si/what-we-do` → `301` to `https://syntellum.si/ai-consultancy`
- `https://syntellum.si/services/generative-applied-ai` → `301` to `https://syntellum.si/ai-engineering`
- `https://syntellum.si/security` → `301` to `https://syntellum.si/privacy`
- `https://syntellum.si/this-page-does-not-exist` → genuine HTTP `404` rendering `404.html`
- `https://syntellum.si/sitemap.xml` → lists only the 9 canonical indexable URLs
- Submit a valid enquiry on `/contact` and confirm arrival at `info@syntellum.si`
- Verify rate limiting (6th submission within 15 min returns HTTP `429`)
- Verify Google Search Console property (`https://syntellum.si`) and submit `sitemap.xml`

## 6. 90-Day Organic Search & Authority Plan

- **Days 1–30 (Technical Validation & Indexing)**: Verify Search Console property, inspect coverage of all 9 canonical URLs, confirm zero soft-404s, verify redirect chains resolve in a single hop, and configure privacy-friendly analytics (e.g., Plausible or server log analytics).
- **Days 31–60 (Substantive Expert Content)**: Publish 3–4 original, technically reviewed articles inside `/insights` aligned to high-intent clusters (e.g., evaluating RAG readiness, permission-aware retrieval architecture, CI/CD evaluation harnesses for LLMs, deciding between deterministic automation vs. agents).
- **Days 61–90 (Evidence & Authority)**: Add the first verified engagement case study using the 8-part template on `/insights` (once client-approved), monitor actual Search Console query impressions across US and European markets, refine page titles/descriptions based on real CTR data, and pursue legitimate technical contributions or partner citations rather than paid link schemes.
