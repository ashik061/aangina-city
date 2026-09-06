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
| `hero-reel.mp4` | Hero video | Full, framed video on the homepage. |
| `tour.mp4` | Virtual Tour video (in the lightbox) | Plays when the play button is clicked. |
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
| `hero-poster.jpg` | Poster frame shown before the hero video plays | 1600 x 900 (16:9) |
| `master-plan.jpg` | Master Plan & Plots section | 1600 x 1200 (4:3) |
| `company.jpg` | Company section photo | 1600 x 1200 (4:3) |
| `tour-poster.jpg` | Virtual Tour thumbnail (behind the play button) | 1600 x 900 (16:9) |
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
