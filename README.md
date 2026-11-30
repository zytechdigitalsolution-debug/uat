# Zytech website

Marketing website for **Zytech: Find. Fix. Prove.** Security as a Service for growing businesses in India.

Built with Next.js (App Router), TypeScript and Tailwind CSS. Every page is statically generated.
The only server code is the contact form endpoint (`POST /api/contact`), which sends email with
[Resend](https://resend.com).

---

## Before you launch: checklist

1. **Fill in the placeholders** in [`content/site.ts`](content/site.ts): city, email, phone, address,
   legal company name, CIN, founder name, leader name and role. They are all in one `placeholders`
   object at the top of the file.
2. **Replace the logos** in [`brand/`](brand/). The current files are generated placeholders. Keep the
   same file names, then run `npm run icons` to rebuild the favicon, app icons and social image.
3. **Verify the DPDP date and penalty** in the `DPDP` constant in `content/site.ts` against the
   current official rules.
4. **Have a lawyer review** `/privacy` and `/terms` (text in [`content/legal.ts`](content/legal.ts)),
   then remove the draft notice (`draftNotice` in the same file, rendered by `components/LegalPage.tsx`).
   Confirm the enquiry retention period (`enquiryRetention`, currently 24 months).
5. **Set the environment variables** in Vercel (below) and verify your sending domain in Resend.

---

## Run it locally

Requirements: Node.js 20.9 or newer (the project pins Node 26 in `.nvmrc`).

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

The site works without the Resend variables; only the contact form will show its error message
(with the email fallback) until they are set.

### Useful scripts

| Command             | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm run dev`       | Start the development server                        |
| `npm run build`     | Production build                                    |
| `npm start`         | Serve the production build                          |
| `npm run lint`      | ESLint                                              |
| `npm run typecheck` | TypeScript type-check                               |
| `npm run format`    | Format everything with Prettier                     |
| `npm test`          | Unit tests (Vitest)                                 |
| `npm run test:e2e`  | Browser smoke tests (Playwright); run `build` first |
| `npm run icons`     | Regenerate favicon, app icons and OG image          |

First time you run the browser tests: `npx playwright install chromium`.

---

## Environment variables

| Name                            | Required          | Example                          | Purpose                                                                                    |
| ------------------------------- | ----------------- | -------------------------------- | ------------------------------------------------------------------------------------------ |
| `RESEND_API_KEY`                | Yes (for form)    | `re_...`                         | Resend API key. Create one at resend.com → API Keys with "Sending access".                 |
| `CONTACT_TO_EMAIL`              | Yes (for form)    | `hello@yourdomain.in`            | Where enquiries are delivered. Separate several addresses with commas.                     |
| `CONTACT_FROM_EMAIL`            | Yes (for form)    | `Zytech <website@yourdomain.in>` | Sender. Must be on a domain verified in Resend.                                            |
| `NEXT_PUBLIC_SITE_URL`          | Yes in production | `https://www.yourdomain.in`      | Canonical URLs, sitemap, robots and social tags. No trailing slash.                        |
| `NEXT_PUBLIC_ANALYTICS_ENABLED` | No                | `true`                           | Turns on cookieless Vercel Web Analytics. Off by default. Also enable Analytics in Vercel. |

Never commit `.env.local` or real keys. `.gitignore` already excludes every `.env*` file except
`.env.example`.

---

## How to edit content

All text lives in typed files in [`content/`](content/). Components only render it, so you can change
wording without touching layout code. Run `npm run typecheck` after editing to catch mistakes.

| File                                                     | Controls                                                                  |
| -------------------------------------------------------- | ------------------------------------------------------------------------- |
| [`content/site.ts`](content/site.ts)                     | **Placeholders**, contact details, navigation, DPDP constant, primary CTA |
| [`content/home.ts`](content/home.ts)                     | Home page: hero, facts, focus areas, services explorer, FAQ, partners     |
| [`content/find-fix-prove.ts`](content/find-fix-prove.ts) | The three steps, timeline, 12-area coverage table                         |
| [`content/services.ts`](content/services.ts)             | Service groups and the security tools list                                |
| [`content/ai-services.ts`](content/ai-services.ts)       | AI services page                                                          |
| [`content/plans.ts`](content/plans.ts)                   | Plans, comparison table, add-ons, plan FAQ                                |
| [`content/about.ts`](content/about.ts)                   | Mission, vision, values, model, leadership                                |
| [`content/contact.ts`](content/contact.ts)               | Form options, form messages, next steps, contact FAQ                      |
| [`content/legal.ts`](content/legal.ts)                   | Privacy policy and terms text                                             |

Notes:

- Prices are intentionally not published. Plan cards show "Contact us for pricing" (`site.pricingNote`).
- Links like `/contact?service=managed` pre-select the service in the form. Valid values are the
  `value` fields in `serviceOptions` in `content/contact.ts`.
- Colours and fonts are defined once as Tailwind theme tokens in [`app/globals.css`](app/globals.css).
- While a contact value is still a `[PLACEHOLDER]`, it is shown as plain text instead of a broken
  `mailto:` or `tel:` link, and it is left out of the structured data.

---

## How the contact form works

`components/ContactForm.tsx` validates in the browser with the same zod schema the server uses
(`lib/contact-schema.ts`), then posts JSON to `app/api/contact/route.ts`, which:

1. Rate-limits by IP (5 requests per 10 minutes, in memory, per server instance).
2. Rejects bodies over 20 KB and re-validates every field.
3. Silently drops submissions where the hidden honeypot field is filled.
4. Rejects forms submitted in under 3 seconds.
5. Sends the enquiry to `CONTACT_TO_EMAIL` with subject "Website enquiry from {name} ({company})" and
   reply-to set to the visitor. All user input is HTML-escaped.
6. Sends the visitor a short auto-reply. If only the auto-reply fails, the visitor still sees success.

On failure the visitor sees a clear message with your email address as a fallback.

---

## Deploy to Vercel

1. Push this repository to GitHub.
2. Sign in at [vercel.com](https://vercel.com) → **Add New → Project** → import the repository.
   Vercel detects Next.js automatically; keep the default build settings.
3. Under **Settings → Environment Variables**, add the variables listed above for the
   **Production** environment (and **Preview** if you want the form to work on preview deployments).
4. Click **Deploy**. Every push to the default branch redeploys production; other branches get preview
   URLs.
5. Optional: **Analytics** tab → enable Web Analytics, then set `NEXT_PUBLIC_ANALYTICS_ENABLED=true` and
   redeploy.

## Deploy with Docker (GoDaddy or any container host)

The [`Dockerfile`](Dockerfile) builds the site and runs Next.js's standalone server (`node server.js`)
inside `/app`. It needs no `npm` at runtime.

1. Point the host at this repository, branch `main`, root directory empty, and choose Docker /
   Dockerfile as the build method.
2. Pass `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_ANALYTICS_ENABLED`) as **build** arguments:
   they are baked into the pages at build time.
3. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` as **runtime** environment
   variables.
4. The container listens on port 3000 by default. If the host sets `PORT`, the server uses that
   instead.

## Deploy to cPanel (shared hosting, no Node.js)

`SITE_URL=https://zytechdigitalsolutions.com bash scripts/build-cpanel.sh` builds a static copy of the site into
`dist/zytech-cpanel.zip`. The Node.js API route is replaced by [`cpanel/contact.php`](cpanel/contact.php)
(same validation, honeypot, minimum fill time and rate limit), and the security headers and clean URLs
come from [`cpanel/.htaccess`](cpanel/.htaccess).

1. In cPanel → **File Manager** → `public_html`, upload the zip and choose **Extract**. Turn on
   **Settings → Show Hidden Files** to see `.htaccess`.
2. Edit `contact-config.php`: set `to` (where enquiries go) and `from` (a mailbox on your domain,
   created in cPanel → **Email Accounts**). Optionally add a Resend API key.
3. Install an SSL certificate (cPanel → **SSL/TLS Status** → Run AutoSSL). Until it is active, comment
   out the two "Force HTTPS" lines in `.htaccess`.
4. Needs PHP 8.0 or newer (cPanel → **Select PHP Version**).

The domain is built into the pages, sitemap and social tags, so rebuild the zip if it changes.

### Resend: verify your sending domain

1. In Resend → **Domains → Add Domain**, enter your domain (or a subdomain such as `mail.yourdomain.in`).
2. Resend shows DNS records (MX and TXT records for the sending subdomain, a DKIM TXT record, and
   optionally a DMARC TXT record). Add each one in GoDaddy as described below, exactly as shown.
3. Click **Verify** in Resend. Then set `CONTACT_FROM_EMAIL` to an address on that domain.

---

## Point a GoDaddy domain at Vercel

1. In Vercel → your project → **Settings → Domains**, add both `yourdomain.in` and
   `www.yourdomain.in`. Choose which one is primary; Vercel redirects the other to it. We suggest
   `www` as primary, with `NEXT_PUBLIC_SITE_URL` set to match.
2. Vercel shows the DNS records it expects. **Always use the exact values Vercel shows for your
   project.** They are usually:

   | Type  | Name (GoDaddy "Name") | Value                  | TTL    |
   | ----- | --------------------- | ---------------------- | ------ |
   | A     | `@`                   | `76.76.21.21`          | 1 hour |
   | CNAME | `www`                 | `cname.vercel-dns.com` | 1 hour |

3. In GoDaddy: **My Products → your domain → DNS** (Manage DNS).
   - Edit the existing **A** record with name `@` and replace its value with Vercel's IP. If there are
     several `@` A records (for example GoDaddy "Parked"), delete the extras so only Vercel's remains.
   - Edit the existing **CNAME** record named `www` (it often points to `@`) and set it to Vercel's
     value.
   - If GoDaddy **Domain Forwarding** is on for the domain, turn it off; it overrides these records.
   - **Do not change MX records** unless you are moving your email. They control your mailbox, not the
     website.
   - Add the Resend records from the previous section here too (type, name and value exactly as Resend
     shows; in GoDaddy, enter only the part of the name before your domain).
4. Wait for DNS to update (usually minutes, up to 48 hours). Vercel shows "Valid Configuration" and
   issues an HTTPS certificate automatically.
5. If you use CAA records, add `0 issue "letsencrypt.org"` so Vercel can issue certificates.

---

## Security

Security headers are set for every route in [`next.config.ts`](next.config.ts): Content-Security-Policy,
X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, Strict-Transport-Security
and Cross-Origin-Opener-Policy. The site sets no cookies, so no consent banner is needed. If you add a
third-party script, add its origin to the CSP and check whether it sets cookies.

The CSP allows `'unsafe-inline'` for scripts because statically generated Next.js pages cannot carry
per-request nonces. Everything else is limited to the site's own origin.

## Quality

- Lighthouse (mobile and desktop, local production build): 100 for Performance, Accessibility, Best
  Practices and SEO on every page when this was written.
- CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs lint, format check, type-check, unit
  tests, build and Playwright tests on every push and pull request.

## Project structure

See [`PLAN.md`](PLAN.md) for the file tree, component list and data model.
