# Website Assets

Every image and video on the site is wired through `src/config/site.ts`. To
update any asset, replace the file **at the same filename** in this folder
and the site picks it up automatically. Nothing else needs to change.

All assets below are real, final client content (no placeholders remain).

| Filename | Used for | Notes |
|---|---|---|
| `logo-horizontal.png` | Navbar logo | Dark green, transparent background. For light backgrounds. |
| `logo-horizontal-white.png` | Footer logo | White, transparent background. For the deep-green footer. |
| `icon-square.png` | Favicon / apple touch icon | Square mark. |
| `apple-touch-icon.png` | iOS home screen icon | Same square mark. |
| `hero-bg.jpg` | Hero section background photo | The site's own highway, with the client's billboards visible. |
| `hero-reel.mp4` | "Why Purbachal, Why Now" video | A vertical 9:16 reel (720x1280), framed at its real aspect ratio, autoplay muted. |
| `tour.mp4` | Virtual Tour video | Plays inline in the Virtual Tour section, autoplay muted with controls. |
| `cta-bg.jpg` | Booking / Final CTA section background | Family looking over the land at sunset, behind the floating booking form. |
| `master-plan.jpg` | Master Plan & Plots section | The real Aangina City Purbachal layout plan. |
| `company.jpg` | Company section, top photo of two stacked | GRINIS event / seminar photo. |
| `company-2.jpg` | Company section, bottom photo of two stacked | Team photo. |
| `location-map.jpg` | Contact section map | Clicking it opens the real Google Maps pin (`siteConfig.mapUrl`) in a new tab. |
| `og-image.jpg` | Social share preview (Facebook/WhatsApp/Twitter link previews) | Currently 1254 x 1254 (square), the client's own poster. Metadata in `layout.tsx` declares the real dimensions. |
| `gallery/gallery-1.jpg` .. `gallery-4.jpg` | Gallery | Real project/event photography. |

## Notes

- All images are served unoptimized (static export), so keep file sizes
  reasonable: JPGs under ~500KB where possible. Most images here were
  re-saved as optimized JPGs from the client's original PNG exports for
  that reason (text/linework in `master-plan.jpg` and `location-map.jpg`
  stays legible at quality 90).
- `siteConfig.mapUrl` is a Google Maps share link, not an embed — the
  Contact section links out to it rather than embedding a live map, so
  there's no API key or CSP consideration.
