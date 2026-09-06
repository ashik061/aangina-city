# Website Assets

Every image and video on the site is wired through `src/config/site.ts`. To
update any asset, replace the file **at the same filename** in this folder
and the site picks it up automatically. Nothing else needs to change.

## Real client assets (already final, do not overwrite with a placeholder)

| Filename | Used for | Notes |
|---|---|---|
| `logo-horizontal.png` | Navbar logo | Dark green, transparent background. For light backgrounds. |
| `logo-horizontal-white.png` | Footer logo | White, transparent background. For the deep-green footer. |
| `icon-square.png` | Favicon / apple touch icon | Square mark. |
| `apple-touch-icon.png` | iOS home screen icon | Same square mark. |
| `hero-bg.jpg` | Hero section background photo | Real photo of the site's own highway, with the client's billboards visible. |
| `hero-reel.mp4` | "Why Purbachal, Why Now" video | A vertical 9:16 reel (720x1280), framed at its real aspect ratio, autoplay muted. |
| `tour.mp4` | Virtual Tour video | Plays inline in the Virtual Tour section, autoplay muted with controls. |
| `og-image.jpg` | Social share preview (Facebook/WhatsApp/Twitter link previews) | 1600 x 628 recommended. |
| `gallery/gallery-lifestyle.jpg` | Gallery | Real project photography. |
| `gallery/gallery-amenities.jpg` | Gallery | Real project photography. |
| `gallery/gallery-location.jpg` | Gallery | Real project photography. |
| `gallery/gallery-brand-cover.jpg` | Gallery | Real project photography. |

## Placeholders (swap these when real photography is ready)

These are simple on-brand "Replace me" graphics at the correct aspect ratio,
so the layout already looks right. Drop in a real photo/graphic at the same
filename and dimensions (or close to them) to replace one.

| Filename | Used for | Recommended size |
|---|---|---|
| `master-plan.jpg` | Master Plan & Plots section | 1600 x 1200 (4:3) |
| `company.jpg` | Company section, top photo of two stacked | 1600 x 1200 (4:3) |
| `company-2.jpg` | Company section, bottom photo of two stacked | 1600 x 1200 (4:3) |
| `tour-poster.jpg` | Fallback poster shown only if the tour video can't autoplay | 1600 x 900 (16:9) |
| `iso-9001.png` | ISO 9001:2015 certification badge (Company section) | 480 x 480, transparent background |
| `gallery-1.jpg`, `gallery-2.jpg`, `gallery-3.jpg` | Spare gallery slots (not currently wired; the live Gallery uses the real photos in `gallery/` above) | 1200 x 1200 (square) |

## Notes

- All images are served unoptimized (static export), so keep file sizes
  reasonable: JPGs under ~500KB, PNGs under ~300KB where possible.
- The two horizontal logos and the square icon are real, final client
  artwork. Everything else marked "placeholder" above is a stand-in.
- To add a real ISO 9001 badge, export it as a square PNG with a
  transparent background at `iso-9001.png` (matches the current placeholder
  seal exactly in shape and usage).
