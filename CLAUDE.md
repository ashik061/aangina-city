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
- `LanguageProvider` (context) + `useLanguage()`, no i18n lib. Toggle swaps everything. **Default English** (`config.defaultLang="en"`); visitors can switch to Bangla. Persist in localStorage; set `document.documentElement.lang` on mount. Fonts via `next/font/google`.
- **Bangla is the primary voice**, English is secondary. Bangla copy should read as a native Bangladeshi real-estate copywriter would write it, warm and confident, not a literal word-for-word translation of the English.

## Brand / design tokens
- Green `#14532D` (primary), `#2E7D32`, lime `#7CB342` (accent, lime→green gradients), cream `#F6F4EE` (cards), bg `#FFFFFF`/`#FAFAF7`, text `#1A1A1A`, muted `#5B6B5F`.
- Cards: rounded-2xl, soft shadow, cream fill, duotone green icon in a rounded tile (like the client's amenity graphic). Leaf motif. Warm greenery imagery.
- Fonts: Poppins (EN headings), Inter (EN body), Hind Siliguri / Anek Bangla (Bangla). Spacious, premium. No shadcn-purple, no generic gradients, no emoji icons.

## Assets
- All assets are now real, final client content, no placeholders remain: `public/assets/logo-horizontal.png` (dark, navbar) + `logo-horizontal-white.png` (white, footer) + `icon-square.png`/`apple-touch-icon.png` (favicon), `hero-bg.jpg` (hero background, the site's own highway), `hero-reel.mp4` (vertical 9:16 reel, plays in "Why Purbachal, Why Now"), `tour.mp4` (Virtual Tour), `cta-bg.jpg` (Booking section background), `master-plan.jpg`, `company.jpg`/`company-2.jpg`, `location-map.jpg` (links out to `siteConfig.mapUrl`, a Google Maps share link, opened in a new tab, not an embed), `og-image.jpg`, and four real photos in `public/assets/gallery/`. See `public/assets/README.md` for the full list and where each is used.
- Video frames must always match the source video's real aspect ratio (check with `ffprobe`), never a default 16:9 box — cropping/letterboxing a mismatched video is a bug, not a style choice.
- Config-driven, one-line swap: everything above is referenced only through `src/config/site.ts`, never hard-coded in a component.

## Facts (do not contradict; no invented prices)
- Location: Purbachal; 12 min from Purbachal RAJUK New Town; beside 180-ft 6-lane highway; near industrial/economic zones; 44% green & utility space.
- Drive times (from the client's poster): Kanchan Bridge 10 min, RAJUK New Town 12 min, International Trade Fair (ICCB) 15 min, Kuril Flyover 25 min, Hazrat Shahjalal Airport 30 min.
- Ownership: registration + namjari (mutation) on full payment. Flexible installments. Prices NOT published — route to contact/visit.
- Contacts: +8801335156555, +8801335156560; info@aanginacity.com; www.aanginacity.com. Corporate office: House 24, Road 9/B, Nikunja 1, Dhaka 1229. Tagline: "Live Elevated. Live Aangina." / "From Land to Lifestyle".
- Socials (confirmed, only these two): Facebook `facebook.com/p/AAngina-City-Purbachal-61579401410735`, Instagram `instagram.com/aanginacity`.

## Sections (top→bottom)
Navbar · Hero(#home) · Stats · Why Choose Us(#why) · Why Purbachal, Why Now · Project Details(#project: location, amenities, master plan) · Virtual Tour · How to Own Your Plot · Company(#company) · FAQ · Booking/CTA(#contact) · Contact+map · Footer.

## SEO / a11y must-haves
Metadata API in layout/page (title, description, OG, Twitter, themeColor #14532D, favicon). JSON-LD (Organization/RealEstateAgent + Place). One `<h1>`. `next/image` (unoptimized) + alt + lazy. Smooth-scroll with sticky-header offset. Focus states, aria labels. Mobile-first, fast.

## Deploy (Cloudflare)
Static export, root directory is `/` (repo root, no `web/` subfolder). If the Cloudflare project is classic Pages: preset **Next.js (Static HTML Export)**, build `npx next build`, output dir `out`, `NODE_VERSION=20`. If it's a git-connected **Workers** project instead (newer Cloudflare accounts may only offer this), it auto-detects Next.js and tries to deploy via the OpenNext SSR adapter, which fails (`ENOENT ... pages-manifest.json`) since this is a static export with no server — `wrangler.jsonc` at the repo root (assets-only, `directory: "./out"`, no `main`) is what makes `wrangler deploy` upload the static files directly instead. Don't delete that file. Add domain aanginacity.com after first deploy. See `DEPLOY.md`.

## Known non-bug: browser-extension hydration warning
`<html>`/`<body>` in `layout.tsx` carry `suppressHydrationWarning` on purpose. Extensions like Grammarly (`data-gr-ext-installed`, `data-new-gr-c-s-check-loaded`) and ColorZilla (`cz-shortcut-listen`) inject attributes onto those two elements before React hydrates, which otherwise logs a scary but harmless hydration-mismatch warning in dev. This only suppresses attribute-mismatch warnings on `<html>`/`<body>` themselves, not real hydration bugs in children — don't "fix" it further or remove it chasing this warning.

## Workflow
Ask before assuming missing content/assets. Commit after each working milestone. Footer credit: "Powered by BrandDebug" → https://branddebug.com/ (opens in a new tab), from `siteConfig.credit`.

## Buttons
One system, defined once in `src/components/ui/Button.tsx`: **Primary** (solid deep-green fill, white text) for the main conversion action; **Secondary** (green outline, dark-green text, soft green hover fill, never white-on-white) for every other action (Call, WhatsApp, Get the Master Plan); **secondaryOnDark** is the one deliberate exception, the same outline treatment recolored for white text over a dark background (currently only the hero). **Never add a per-usage `className` color override on `<Button>`** — two Tailwind utility classes targeting the same property (e.g. a variant's `border-brand-900` plus an override's `border-white`) don't reliably resolve by className order, only by whichever the compiled stylesheet happens to emit last, which is exactly how the original white-on-white bug happened. If an existing variant doesn't fit, add a new named variant to the `variants` record instead. `border-2` lives in `base`, not per-variant (primary gets `border-transparent`), so every variant renders at the identical outer size — putting the border only on outlined variants makes them a few px bigger than primary when placed side by side.

## Hero & Navbar
Hero has a real background photo (`hero-bg.jpg`, the site's own highway) with a scrim, left-aligned white text, no video and no phone mockup. Navbar is **transparent over the hero, solid white once scrolled** (`Navbar.tsx`'s `solid` state) — the `Logo` component's `tone` prop must track that (`light` transparent / `dark` solid) since the horizontal logo is dark-on-transparent artwork with no built-in contrast of its own.

## Known gotcha: Bangla + letter-spacing
Tailwind's `tracking-wide`/`tracking-widest` (used on eyebrow labels) breaks OpenType shaping for Bengali, a complex script — it can make a thin glyph like "১" render invisibly. Fixed once, globally, in `globals.css` (`:root[data-lang="bn"] .tracking-wide, ... .tracking-widest { letter-spacing: normal }`). Don't add tracking utilities back onto Bangla text without accounting for this.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
