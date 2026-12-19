# Foundora X

Marketing site for **Foundora X**, a company that builds a business end to end in Pakistan:
niche research → sourcing / manufacturing → packaging → brand → website → marketing → sales → doorstep delivery.

Built with Next.js (App Router), TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, Framer Motion and
React Three Fiber. One shared 3D scene (the **Foundora Core**, an X-shaped crystal) runs behind every page and
reacts to scroll, so the site reads as one continuous journey.

> **Nothing here is real data yet.** Clients, partners, team, numbers and testimonials are placeholders and are
> marked `placeholder: true` in `/content`. A dev banner lists them. See the [placeholder checklist](#placeholder-checklist).

---

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3000
```

| Script           | What it does                         |
| ---------------- | ------------------------------------ |
| `npm run dev`    | Dev server (Turbopack)               |
| `npm run build`  | Production build (must pass, 0 errs) |
| `npm run start`  | Serve the production build           |
| `npm run lint`   | ESLint (must pass, 0 errs)           |
| `npm run format` | Prettier (with Tailwind class order) |

Requires Node 20.9+.

## Environment variables

All optional. Without them the site still works, and form submissions are logged to the server console.

| Variable                              | Purpose                                                                 |
| ------------------------------------- | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                | Canonical URL used for SEO, sitemap and OG images                       |
| `NEXT_PUBLIC_SHOW_PLACEHOLDER_BANNER` | Set to `false` to hide the placeholder banner (do this at launch)       |
| `RESEND_API_KEY`                      | Send lead emails through Resend                                         |
| `LEAD_TO_EMAIL` / `LEAD_FROM_EMAIL`   | Inbox that receives leads / verified sender address                    |
| `LEAD_WEBHOOK_URL`                    | Also POST every lead as JSON (Zapier, Make, a Google Sheet, a CRM…)     |
| `NEXT_PUBLIC_GA_ID`                   | Google Analytics 4. Loads only after cookie consent                     |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`        | Plausible analytics. Loads only after cookie consent                    |

All forms (contact, start questionnaire, audit, partner application, careers) post to `/api/lead`, which
validates with Zod, rejects honeypot hits, rate-limits each IP (8 per 10 min) and sends through Resend and/or the webhook.

## Editing content

Every word, number and image lives in `/content`, and Zod validates it at build time, so a typo fails the build
rather than breaking a page.

| File                         | Controls                                                                      |
| ---------------------------- | ----------------------------------------------------------------------------- |
| `content/site.ts`            | Name, contact details, WhatsApp, address, socials, hero stats, story, values, cities, budget ranges |
| `content/services.ts`        | The 15 services and their 4 pillars (generates `/services/[slug]`)           |
| `content/packages.ts`        | Packages; `startingPrice: null` shows "Custom quote"                         |
| `content/partners.ts`        | Manufacturers, suppliers, packaging and couriers in the Network               |
| `content/brands.ts`          | Brands launched (`/network/brands`, home marquee)                             |
| `content/portfolio.ts`       | Portfolio items and their metrics                                             |
| `content/case-studies/*.mdx` | Long-form case studies linked from portfolio items                            |
| `content/team.ts`            | Team (`/team`, founder note)                                                  |
| `content/testimonials.ts`    | Testimonials. **The section stays hidden while this is empty**                 |
| `content/faq.ts`             | FAQ (home + FAQ JSON-LD)                                                      |
| `content/jobs.ts`            | Open roles on `/careers`                                                      |
| `content/questionnaire.ts`   | `/start` questions and the rules that pick niches and a package               |
| `content/posts/*.mdx`        | Insights articles                                                             |
| `content/legal/*.mdx`        | Privacy, terms, refund policy (**drafts: have a lawyer review them**)          |

Images go in `/public` (for example `/public/portfolio/my-brand/cover.jpg`) and are referenced as `/portfolio/my-brand/cover.jpg`.
Any image left `null` renders a labelled placeholder block.

### Add a portfolio project
1. Put the images in `public/portfolio/<slug>/`.
2. Add an entry to `content/portfolio.ts` with `placeholder: false`. Fill in `metrics` only with real, verifiable numbers (`null` shows `[__]`).
3. Optional: write `content/case-studies/<slug>.mdx` (copy `sample-brand-identity.mdx`) and set `caseStudy: "<slug>"`.

### Add a partner
Add an entry to `content/partners.ts` with a `category` (`manufacturer`, `supplier`, `packaging`, `courier`).
Partners appear anonymised ("Manufacturer · Lahore") unless `public: true`. **Only set this once the partner has agreed in writing.**
Couriers also take `courier.coverage` (city ids from `site.deliveryCities`) for the coverage map, plus COD/same-day/overnight/returns (`null` = not confirmed).

### Add a team member
Add an entry to `content/team.ts` with a `photo` (or `null`) and a `group` (`founders`, `leadership`, `team`). The home founder note uses the first member in `founders`.

### Add an article
Create `content/posts/<slug>.mdx` with frontmatter `title`, `excerpt`, `date`, `category`, `cover`, `published`.
Posts with `published: false` show in dev and are hidden in production.

## Deploy (Vercel)

1. Push this repo to GitHub and **Import** it on [vercel.com/new](https://vercel.com/new). Vercel detects Next.js, so no config is needed.
2. Add the environment variables above in *Project → Settings → Environment Variables*. Set `NEXT_PUBLIC_SITE_URL` to your domain and `NEXT_PUBLIC_SHOW_PLACEHOLDER_BANNER=false`.
3. *Settings → Domains → Add* `foundorax.com` (or your domain). At your registrar, point an `A` record to `76.76.21.21` and `www` as a `CNAME` to `cname.vercel-dns.com`. Vercel issues HTTPS automatically.
4. In Resend, verify the domain and use an address on it as `LEAD_FROM_EMAIL`.

## Preview on GitHub Pages

Every push to `main` runs `.github/workflows/deploy-pages.yml`, which builds a static copy (`npm run build:pages`) and
publishes it to the `gh-pages` branch, served at `https://<owner>.github.io/<repo>/`.
The static copy has no server, so forms open the visitor's email app with their answers prefilled instead of calling `/api/lead`.
For the full version (real form delivery), deploy to Vercel as above.

## Project structure

```
app/                 routes (App Router), API route, sitemap, robots, OG image
components/
  layout/            navbar, footer, providers (Lenis, theme, motion prefs), banners
  motion/            SplitText, Reveal, Magnetic, Marquee, Counter, cursor, preloader, page transition
  three/             shared R3F scene: Core, Particles, ProductBox, NetworkGlobe, camera targets
  sections/          page sections grouped by page (home/, services/, network/, …)
  ui/                buttons, badges, fields, drawer, accordion, logo, icons
content/             all copy and data (validated by lib/schemas.ts)
lib/                 schemas, SEO helpers, geo projection for the Pakistan map, global scene store
```

## Accessibility & performance

- Respects `prefers-reduced-motion` and has its own **Reduce motion** switch in the footer (saved). In that mode every 3D/animated
  scene swaps to a static SVG. Without WebGL, the same fallbacks show.
- Keyboard navigation with a skip link, visible focus, focus-trapped drawers and Esc to close; the custom cursor is desktop-only.
- 3D adapts to the device: capped DPR, `PerformanceMonitor` drops post-processing and particle count on slow devices, and the scene mounts on idle after first paint.
- Dark theme by default, with a light theme toggle (saved).
- Per-page metadata, canonical URLs, Open Graph images, `sitemap.xml`, `robots.txt`, and JSON-LD (Organization, LocalBusiness, Service, BreadcrumbList, FAQPage, Article).

## Decisions

- **Brand name.** Written "Foundora X" as requested. The logo is the wordmark `FOUNDORA` plus a drawn X mark (`components/ui/Logo.tsx`), and the same X is the 3D Core.
- **One canvas.** A single fixed `<Canvas>` lives in the root layout and a tiny store (`lib/store.ts`) tells it what to show. Each page sets a mode (home / page / split / start / broken) and the home chapters drive `store.chapter` from scroll. This avoids WebGL context churn between pages. The only exception is the **Network globe**, which has its own small canvas because it is interactive and lives inside the page flow.
- **Sticky chapters, not GSAP pin.** Home chapters use CSS `position: sticky` with ScrollTrigger only reading progress. It is smoother with Lenis, cheaper on mobile, and degrades to normal scrolling.
- **Inline static Cores.** Small inline spots (the services icon ring, reduced-motion fallbacks) use `CoreStatic`, an SVG of the same X, rather than a second 3D instance. The 3D Core floats in the corner on inner pages and moves next to the footer statement.
- **Forms.** One endpoint (`/api/lead`) with a `type` field, so routing leads to email or a CRM is a single change. Partner product photos are downscaled in the browser and sent as email attachments; no storage bucket is needed.
- **No invented facts.** Unknown numbers render as `[__]`, unknown partners as anonymised placeholders, and testimonials are hidden until real ones exist. Legal pages are marked as drafts.
- **No third-party logos.** Partner and courier names are placeholders. Add real logos only with permission.

## Placeholder checklist

Replace these before launch, then set `NEXT_PUBLIC_SHOW_PLACEHOLDER_BANNER=false`:

- [ ] `content/site.ts`: phone, WhatsApp number, email, office address, map embed, hours, social links
- [ ] `content/site.ts`: hero stats (brands launched, partners, cities), currently `null`
- [ ] `content/site.ts`: story timeline, mission, vision, office photos, sample sales report
- [ ] `content/partners.ts`: 13 placeholder partners (real cities, MOQs, lead times, coverage; names only with consent)
- [ ] `content/portfolio.ts`: 10 placeholder projects (covers, galleries, real metrics, client permission)
- [ ] `content/case-studies/sample-brand-identity.mdx`: replace with a real case study
- [ ] `content/team.ts`: 11 placeholder members (names, roles, photos, bios)
- [ ] `content/brands.ts`: 6 placeholder brands
- [ ] `content/testimonials.ts`: add real testimonials (section appears automatically)
- [ ] `content/packages.ts`: starting prices (or keep "Custom quote")
- [ ] `content/posts/*.mdx`: finish the 3 draft articles and set `published: true`
- [ ] `content/legal/*.mdx`: lawyer review of privacy, terms, refund policy
- [ ] `public/`: real photos and brand imagery for the placeholder blocks
- [ ] Environment: `NEXT_PUBLIC_SITE_URL`, Resend keys, analytics IDs
