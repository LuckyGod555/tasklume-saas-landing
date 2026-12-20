# Tasklume — SaaS Landing Page

A responsive, animated marketing site for a fictional team-planning SaaS. Built to show production-quality landing-page work: clean component architecture, accessible UI, dark mode and a validated lead form backed by an API route.

**Live demo:** _coming soon (Vercel)_

> Tasklume is a fictional brand created for this portfolio project. Company names and testimonials are placeholders.

## Features

- **Hero with product mock-up**: staggered entrance animations (Framer Motion)
- **Pricing with monthly / yearly toggle**: animated price change, “most popular” plan highlighted
- **FAQ accordion**: keyboard accessible, `aria-expanded` / `aria-controls`
- **Contact form**: live validation on blur and change, shared validation on client and server (`/api/contact`), loading, error and success states, focus moves to the first invalid field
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
    api/contact/route.ts# server-side validation of the lead form
  components/           # header, hero, features, pricing, faq, contact, footer…
  data/content.ts       # all copy and pricing data in one place
  lib/contact.ts        # validation shared by client and server
```

All text and prices live in `src/data/content.ts`, so you can rebrand the page without touching components.

## Deploy

Import the repository on [Vercel](https://vercel.com/new); no environment variables are needed.
