# Zytech website: build plan

Production marketing site for Zytech ("Find. Fix. Prove."), a Security-as-a-Service
company for growing businesses in India.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4, statically generated pages
- Fonts: Poppins (headings) + Inter (body) via `next/font/google` (self-hosted at build time, no runtime CDN)
- Icons: `lucide-react`
- Contact form: `POST /api/contact` route handler → Resend, zod validation (shared client/server),
  honeypot + minimum fill time + per-IP rate limit, HTML-escaped email bodies
- Tests: Vitest (validation, escaping, rate limit, route handler with mocked Resend),
  Playwright smoke tests (pages, nav, form errors/success with mocked API)
- Quality: ESLint (flat config, `eslint-config-next`) + Prettier, GitHub Actions CI
- Hosting: Vercel; DNS at GoDaddy

## File tree

```
.
├── PLAN.md, README.md, .env.example
├── .github/workflows/ci.yml
├── brand/                     # source logos (placeholder wordmark until real files are added)
├── public/                    # logos copied from /brand, generated icons
├── scripts/generate-icons.mjs # builds favicon / apple-touch-icon / OG image from /brand
├── content/                   # ALL copy lives here (typed)
│   ├── site.ts                # placeholders, contact details, nav, DPDP constant
│   ├── home.ts, find-fix-prove.ts, services.ts, ai-services.ts,
│   ├── plans.ts, about.ts, contact.ts, legal.ts, faq.ts
│   └── types.ts
├── lib/
│   ├── contact-schema.ts      # zod schema + option lists (shared)
│   ├── escape-html.ts
│   ├── rate-limit.ts
│   ├── email.ts               # builds enquiry + auto-reply emails
│   └── seo.ts                 # metadata helper, JSON-LD
├── components/
│   ├── Header.tsx, ServicesMenu.tsx, MobileNav.tsx, Footer.tsx
│   ├── Hero.tsx, SectionHeading.tsx, Section.tsx, Card.tsx, PlanCard.tsx
│   ├── Tabs.tsx, ServicesExplorer.tsx, Accordion.tsx, ComparisonTable.tsx
│   ├── CTABand.tsx, ContactForm.tsx, Icon.tsx, JsonLd.tsx, Analytics.tsx
├── app/
│   ├── layout.tsx, globals.css, not-found.tsx, sitemap.ts, robots.ts
│   ├── icon / apple-icon / opengraph-image (static files)
│   ├── page.tsx (home)
│   ├── find-fix-prove/, services/, ai-services/, plans/, about/, contact/
│   ├── privacy/, terms/
│   └── api/contact/route.ts
└── tests/
    ├── unit/*.test.ts         # Vitest
    └── e2e/*.spec.ts          # Playwright
```

## Components

Header (top bar + sticky nav + Services dropdown, hover and keyboard), MobileNav, Footer,
Hero, Section, SectionHeading, Card (4px coloured top border), PlanCard, Tabs (ARIA tablist),
ServicesExplorer, Accordion (FAQ, ARIA button/region), ComparisonTable, CTABand, ContactForm.

## Data model (content/types.ts)

- `Accent = "find" | "fix" | "prove"`
- `CardItem { title; body; href?; icon; accent? }`
- `ServiceGroup { id (anchor); title; intro; items: {title; body}[]; note? }`
- `ExplorerService { title; body; category; href }`
- `Plan { id; name; stage; tagline; badge?; features[]; includesFrom? }`
- `FaqItem { q; a }`
- `CoverageRow { area; find; fix; prove }`
- `site` object: name, tagline, url, contact (email, phone, address, city), legal
  (company name, CIN), people (founder, leader name/role), nav, DPDP constant.

## Checklist

- [x] PLAN.md
- [ ] Scaffold, Tailwind tokens, fonts
- [ ] Shared components
- [ ] Content files (placeholders centralised in content/site.ts)
- [ ] Pages: /, /find-fix-prove, /services, /ai-services, /plans, /about, /contact, /privacy, /terms, 404
- [ ] Contact API: zod, honeypot, min fill time, rate limit, escaping, Resend, auto-reply
- [ ] Vitest + Playwright tests
- [ ] SEO: metadata, canonical, OG/Twitter, JSON-LD, sitemap, robots
- [ ] Security headers (CSP, XFO, Referrer-Policy, Permissions-Policy, HSTS)
- [ ] Optional cookieless analytics behind env flag
- [ ] Responsive check at 360 / 768 / 1280
- [ ] Lighthouse ≥ 95 on all four categories
- [ ] README: local setup, env vars, editing content, Vercel, GoDaddy DNS
- [ ] CI workflow
