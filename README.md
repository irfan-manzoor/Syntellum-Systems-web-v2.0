# Syntellum Systems

Specialised AI Consultancy and AI Engineering website (`syntellum.si`).

Syntellum Systems serves enterprise organisations and mid-market businesses across the United States and Europe through two integrated practices—**AI Consultancy** and **AI Engineering**. This repository builds a statically pre-rendered React 19 application featuring interactive SVG/HTML architectural visualisations, progressive-interactive Intelligence Architecture storytelling, per-route SEO metadata and Schema.org JSON-LD, and a Hostinger-ready Apache + PHP deployment bundle.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | React 19 + TypeScript 7 |
| **Build & SSR Pre-render** | Vite 8 (`vite build` + `vite build --ssr`) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Icons** | Lucide React |
| **Visualisations** | Hand-authored interactive SVG diagrams & lightweight HTML5 Canvas light rails |
| **Hosting & Transport** | Static HTML/CSS/JS + Apache `.htaccess` + `public/contact.php` |

*(No Three.js, D3, Motion, or Express runtime dependencies are used.)*

---

## Project Structure

```text
├── public/
│   ├── .htaccess                  # Apache/LiteSpeed HTTPS, 301 redirects, CSP, caching & 404 handling
│   ├── contact.php                # Production contact form mail handler (Hostinger)
│   ├── favicon.svg                # Brand favicon
│   ├── robots.txt                 # Crawler directives
│   ├── sitemap.xml                # Auto-generated XML sitemap
│   └── assets/images/             # Canonical optimised WebP photography, official_logo.png & og-syntellum.jpg
├── scripts/
│   ├── generate-sitemap.mjs       # Generates public/sitemap.xml & dist/sitemap.xml from seoRoutes.json
│   └── prerender-seo.mjs          # Renders flat pre-rendered HTML routes + 404.html into dist/
├── src/
│   ├── components/
│   │   ├── architecture/
│   │   │   ├── IntelligenceAmbientCanvas.tsx        # Lazy-loaded volumetric rail backdrop (IO + visibility + reduced-motion aware)
│   │   │   ├── IntelligenceArchitectureExplorer.tsx # Interactive 5-layer business-first architecture explorer
│   │   │   └── IntelligenceArchitectureMotif.tsx    # StratumBridge, StratumLocator, BlueprintCornerFrame, PracticeSignatureMark
│   │   ├── diagrams/
│   │   │   └── ArchitectureDiagrams.tsx             # Enterprise, Consultancy→Engineering, RAG, Agent, EvalOps & Lifecycle SVGs
│   │   ├── home/
│   │   │   ├── CapabilityArchitectureMap.tsx        # Unified tablist blueprint switcher across both practices
│   │   │   ├── HeroIntelligenceVisual.tsx           # Cinematic, minimal 5-plane hero system visual
│   │   │   ├── HeroSpatialCanvas.tsx                # Precision perspective light rails (IO + visibility + reduced-motion aware)
│   │   │   ├── IndustriesShowcase.tsx               # Interactive 4-sector showcase
│   │   │   ├── InteractiveLifecycleDiagram.tsx      # 6-stage interactive delivery lifecycle
│   │   │   ├── PracticeMiniVisuals.tsx              # PoC-to-production & practice preview diagrams
│   │   │   └── RevealOnScroll.tsx                   # Hydration-safe scroll reveal wrapper
│   │   ├── ContactForm.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Logo.tsx
│   │   └── PagePrimitives.tsx
│   ├── content/
│   │   ├── approach.ts            # Six-stage delivery lifecycle content
│   │   ├── industries.ts          # Priority domains & illustrative patterns
│   │   ├── insights.ts            # Editorial index configuration
│   │   ├── practices.ts           # AI Consultancy & AI Engineering definitions
│   │   └── site.ts                # Site-wide metadata and contact details
│   ├── data/
│   │   ├── intelligenceArchitecture.ts # 5-layer Intelligence Architecture model (purpose, application, engineering detail)
│   │   └── seoRoutes.json         # Single source of truth for per-route titles, descriptions, OG images & breadcrumbs
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── ConsultancyPage.tsx
│   │   ├── EngineeringPage.tsx
│   │   ├── IndustriesPage.tsx
│   │   ├── ApproachPage.tsx
│   │   ├── InsightsPage.tsx
│   │   ├── AboutPage.tsx
│   │   ├── PrivacySecurityPage.tsx
│   │   ├── ContactPage.tsx
│   │   └── NotFoundPage.tsx
│   ├── utils/
│   │   └── seo.ts                 # Client-side route head metadata & canonical sync
│   ├── App.tsx                    # Root layout and client router wiring
│   ├── entry-server.tsx           # SSR entry used by prerender-seo.mjs
│   ├── index.css                  # Tailwind v4 imports, tokens, animation & reveal utilities
│   ├── main.tsx                   # React 19 client hydration entry
│   └── router.tsx                 # Lightweight history router
├── index.html
├── metadata.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts                 # Vite config, dev contact.php mock & sitemap build hook
```

---

## Application Routes

| Route | Page | Output in `dist/` |
| --- | --- | --- |
| `/` | Home (`HomePage`) | `dist/index.html` |
| `/ai-consultancy` | AI Consultancy (`ConsultancyPage`) | `dist/ai-consultancy.html` |
| `/ai-engineering` | AI Engineering (`EngineeringPage`) | `dist/ai-engineering.html` |
| `/industries` | Industries & Applications (`IndustriesPage`) | `dist/industries.html` |
| `/approach` | Six-Stage Approach (`ApproachPage`) | `dist/approach.html` |
| `/insights` | Insights & Perspectives (`InsightsPage`) | `dist/insights.html` |
| `/about` | About (`AboutPage`) | `dist/about.html` |
| `/privacy` | Privacy & Security (`PrivacySecurityPage`) | `dist/privacy.html` |
| `/contact` | Contact (`ContactPage`) | `dist/contact.html` |
| *(unknown URL)* | Not Found (`NotFoundPage`) | `dist/404.html` (HTTP 404 via `.htaccess`) |

### Legacy 301 Redirects (`public/.htaccess`)

- `/what-we-do`, `/services`, `/services/ai-technology-advisory` → `/ai-consultancy`
- `/services/generative-applied-ai`, `/services/ai-data-engineering`, `/services/intelligent-operations`, `/services/technology-resource-augmentation` → `/ai-engineering`
- `/security` → `/privacy`

---

## Development & Build Commands

### Prerequisites

- **Node.js** 20+ and **npm**

### Install Dependencies

```bash
npm install
```

### Start Development Server

Starts Vite on port `3000` (with `/contact.php` simulated locally by `phpContactDevPlugin` in `vite.config.ts` and automatic sitemap generation on build start):

```bash
npm run dev
```

### Type-Check / Lint

```bash
npm run lint
```

### Production Build (Sitemap + Client + SSR Pre-render)

Runs:
1. `node scripts/generate-sitemap.mjs`
2. `vite build`
3. `vite build --ssr src/entry-server.tsx --outDir dist-ssr`
4. `node scripts/prerender-seo.mjs`
5. `rm -rf dist-ssr`

```bash
npm run build
```

Preview the production bundle locally:

```bash
npm run preview
```

---

## Content, SEO & Media Management

- **Route SEO & Sitemap**: Edit `src/data/seoRoutes.json` as the single source of truth for page titles, descriptions, OG images, Schema.org types, and breadcrumbs.
- **Canonical Assets**: All photographic imagery is stored as optimised WebP files in `public/assets/images/`, alongside `official_logo.png` (brand mark/icon) and `og-syntellum.jpg` (1200×630 JPEG for OpenGraph/Twitter crawler compatibility).
- **Environment Variables**: See `.env.example` (`GEMINI_API_KEY`, `APP_URL`). The production website is completely static and does not require `GEMINI_API_KEY` or runtime API keys.

---

## Deployment (Hostinger / Apache + PHP)

1. Run `npm run lint && npm run build`.
2. Verify `dist/` contains all 9 route HTML snapshots, `404.html`, `.htaccess`, `contact.php`, `robots.txt`, `sitemap.xml`, `favicon.svg`, and `assets/`.
3. Upload the **contents** of `dist/` to the web root (e.g., `public_html/`).
4. Ensure PHP `mail()` transport is configured on the host for `contact.php` submissions from `/contact`.
5. Confirm `https://syntellum.si/` returns HTTP 200, legacy redirects return 301, and unknown URLs serve `404.html` with HTTP 404.
