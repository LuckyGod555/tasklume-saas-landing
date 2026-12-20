# Tasklume — SaaS Landing Page

A responsive, animated marketing site for a fictional team-planning SaaS. Built to show production-quality landing-page work: clean component architecture, accessible UI, dark mode and a validated lead form.

**Live demo:** https://luckygod555.github.io/tasklume-saas-landing/

> Tasklume is a fictional brand created for this portfolio project. Company names and testimonials are placeholders.

## Features

- **Hero with product mock-up**: staggered entrance animations (Framer Motion)
- **Pricing with monthly / yearly toggle**: animated price change, “most popular” plan highlighted
- **FAQ accordion**: keyboard accessible, `aria-expanded` / `aria-controls`
- **Contact form**: live validation on blur and change, validation in one module (`src/lib/contact.ts`) that a real API would reuse, loading, error and success states, focus moves to the first invalid field
- **Dark / light / system theme**: no flash on load (`next-themes`)
- **Responsive from 320 px up**: animated mobile menu that closes on Escape or on resize to desktop
- **Scroll-reveal animations**: switch off automatically for users with `prefers-reduced-motion`
- **SEO basics**: metadata, Open Graph, semantic sections and landmarks

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | lucide-react |
| Theme | next-themes |

## Screenshots

| Light | Dark | Mobile |
|---|---|---|
| ![Light theme](docs/light.png) | ![Dark theme](docs/dark.png) | ![Mobile](docs/mobile.png) |

![Pricing section, dark theme](docs/pricing.png)

## Getting started

Requirements: Node.js 20.9+ and pnpm (or npm).

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Production build:

```bash
pnpm build
pnpm start
```

## Project structure

```
src/
  app/
    layout.tsx          # fonts, metadata, theme provider
    page.tsx            # assembles the sections
  components/           # header, hero, features, pricing, faq, contact, footer…
  data/content.ts       # all copy and pricing data in one place
  lib/contact.ts        # lead validation and the (simulated) submit
```

All text and prices live in `src/data/content.ts`, so you can rebrand the page without touching components.

## Deploy

The site is exported as static files and published to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. The demo has no server, so the form only simulates sending; in a real project `submitLead` would post to an API route or a service such as Resend. The same code also deploys to Vercel with no changes: the Pages settings switch on only when `GITHUB_PAGES=true`.
