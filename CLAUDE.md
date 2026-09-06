# CLAUDE.md — Aangina City Purbachal website

Context for Claude Code. Read before any change. Place at the repo root (`web/CLAUDE.md`).

## What this is
A premium, conversion-focused **single-page landing site** for **Aangina City Purbachal**, a planned residential **plot** project in Purbachal, Dhaka, by **Salsabil Assets Limited** (ISO 9001:2015). Goal: get visitors to **book a site visit** / request the master plan.

## Stack & hard rules
- **Next.js (App Router) + TypeScript + Tailwind CSS.** framer-motion + lucide-react only.
- **STATIC EXPORT** for Cloudflare Pages: `next.config.js` has `output:'export'`, `images:{unoptimized:true}`, `trailingSlash:true`. `next build` must emit `out/`.
- **NO backend.** No Supabase/Firebase/DB/auth, no server actions, no API/route handlers. Everything pre-renders to static HTML.
- Interactive parts (language toggle, form, framer-motion, accordion) are Client Components (`"use client"`); keep `layout.tsx` + page shell as Server Components so metadata/JSON-LD pre-render.
- Forms have no server: submit opens a **pre-filled WhatsApp** chat (`wa.me/8801335156555`) + `mailto:` fallback + toast. One helper.
- Single page (`src/app/page.tsx`); navbar links smooth-scroll to sections; each section a component in `src/components/sections/`. Future real pages go under `src/app/<route>/`.

## Edit points (change content/assets HERE only)
- `src/content/site.ts` — ALL text, `en` + `bn`, identical keys. Source of truth = `Aangina_City_Website_Copy_EN_BN.md`. No hard-coded strings.
- `src/config/site.ts` — ALL assets, links, contacts, `defaultLang`, video paths, `mapEmbedUrl`.

## Bilingual
- `LanguageProvider` (context) + `useLanguage()`, no i18n lib. Toggle swaps everything. **Default Bangla** (`config.defaultLang="bn"`). Persist in localStorage; set `document.documentElement.lang` on mount. Fonts via `next/font/google`.

## Brand / design tokens
- Green `#14532D` (primary), `#2E7D32`, lime `#7CB342` (accent, lime→green gradients), cream `#F6F4EE` (cards), bg `#FFFFFF`/`#FAFAF7`, text `#1A1A1A`, muted `#5B6B5F`.
- Cards: rounded-2xl, soft shadow, cream fill, duotone green icon in a rounded tile (like the client's amenity graphic). Leaf motif. Warm greenery imagery.
- Fonts: Poppins (EN headings), Inter (EN body), Hind Siliguri / Anek Bangla (Bangla). Spacious, premium. No shadcn-purple, no generic gradients, no emoji icons.

## Assets
- Logo `public/assets/logo.png`. Videos `public/assets/hero-reel.mp4` (hero) + `public/assets/tour.mp4` (Virtual Tour). Config-driven, one-line swap. Real hero/master-plan/gallery/OG images generated later (see `Aangina_City_Image_Prompts.md`).

## Facts (do not contradict; no invented prices)
- Location: Purbachal; 12 min from Purbachal RAJUK New Town; beside 180-ft 6-lane highway; near industrial/economic zones; 44% green & utility space.
- Ownership: registration + namjari (mutation) on full payment. Flexible installments. Prices NOT published — route to contact/visit.
- Contacts: +8801335156555, +8801335156560; info@aanginacity.com; www.aanginacity.com. Marketing office: Nikunja 01, Dhaka. Tagline: "Live Elevated. Live Aangina." / "From Land to Lifestyle".

## Sections (top→bottom)
Navbar · Hero(#home) · Stats · Why Choose Us(#why) · Why Purbachal, Why Now · Project Details(#project: location, amenities, master plan) · Virtual Tour · How to Own Your Plot · Company(#company) · FAQ · Booking/CTA(#contact) · Contact+map · Footer.

## SEO / a11y must-haves
Metadata API in layout/page (title, description, OG, Twitter, themeColor #14532D, favicon). JSON-LD (Organization/RealEstateAgent + Place). One `<h1>`. `next/image` (unoptimized) + alt + lazy. Smooth-scroll with sticky-header offset. Focus states, aria labels. Mobile-first, fast.

## Deploy (Cloudflare Pages)
Static export → connect GitHub repo in Cloudflare Pages. Preset **Next.js (Static HTML Export)**, build `npx next build`, output dir **`out`**, root `web`, `NODE_VERSION=20`. Add domain aanginacity.com after first deploy. See `DEPLOY.md`.

## Workflow
Ask before assuming missing content/assets. Commit after each working milestone. Footer credit: "Website by NexAura Agency".

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
