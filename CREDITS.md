# Asset sources & licensing

This site uses two kinds of photography:

- **Business photos (gallery and About section):** real photographs supplied by Top Tier Mobile Detailing and stored locally as WebP files in `public/media/images/`. They were downloaded from the image links the owner supplied (Google Business Profile photo links), converted to WebP (long edge 2000 px, quality 82, metadata removed) and, for the About photo only, cropped to 4:3. No image content was generated, retouched or replaced. The originals are not hotlinked.
- **Licensed stock media (hero video, service cards, "Why Top Tier" photo):** illustrative Pexels assets, not photographs of Top Tier Mobile Detailing work. They are labelled as illustrative where relevant.

The old stock gallery images, the stock before/after comparison and the old stock About photo were removed when the real business photos were added.

---

## Business-supplied photos

Local files in `public/media/images/`. Titles and alt text describe only what is visible in each photo.

| Local file | Supplied photo | What it shows | Processing |
| --- | --- | --- | --- |
| `gallery-classic-coupe-front-temecula.webp` | Photo 3 (3024×4032) | Front view of a lime-green classic sports coupe under a canopy | Resized 1500×2000, WebP q82 |
| `gallery-white-pickup-exterior-temecula.webp` | Photo 5 (1242×2208) | Clean white GMC pickup truck on a concrete driveway | Resized 1125×2000, WebP q82 |
| `gallery-towel-business-cards-armrest-temecula.webp` | Photo 8 (2048×1536) | Folded grey microfiber towel and Top Tier business cards on a black leather armrest | Resized 2000×1500, WebP q82 |
| `gallery-classic-coupe-rear-temecula.webp` | Photo 6 (3024×4032) | Rear three-quarter view of the lime-green classic coupe under a canopy | Resized 1500×2000, WebP q82 |
| `gallery-classic-coupe-hatch-cabin-temecula.webp` | Photo 10 (4032×3024) | Open rear hatch of the classic coupe showing the cargo area, seats and dashboard | Resized 2000×1500, WebP q82 |
| `gallery-ram-pickup-steering-wheel-temecula.webp` | Photo 1 (1536×2048) | Black leather RAM steering wheel and dashboard | Resized 1500×2000, WebP q82 |
| `gallery-leather-armrest-detail-temecula.webp` | Photo 4 (2048×1536) | Close-up of a black leather door armrest with double stitching | Resized 2000×1500, WebP q82 |
| `gallery-classic-coupe-gloss-roof-temecula.webp` | Photo 12 (3024×4032) | Glossy lime-green roof and open door of the classic coupe | Resized 1500×2000, WebP q82 |
| `gallery-pickup-cabin-rear-seats-temecula.webp` | Photo 9 (3024×4032) | Black leather pickup cabin with rear bench seats seen through the open rear door | Resized 1500×2000, WebP q82 |
| `gallery-ram-pickup-air-vent-temecula.webp` | Photo 2 (1536×2048) | Close-up of a dashboard air vent with silver trim in a RAM pickup | Resized 1500×2000, WebP q82 |
| `about-mobile-detailing-setup-temecula.webp` | Photo 11 (3024×4032) | Mobile detailing setup: canopy over the green classic coupe, with pressure washer, vacuum and generator in the foreground | Cropped to 4:3 (kept the canopy, car and equipment), resized 1600×1200, WebP q82 |

Two supplied images are intentionally not used on the site:

- **Photo 7** (rear floor area with loose paper and scissors): not strong enough for the portfolio and not clear about the service shown.
- **Photo 13** (business logo graphic with phone number): it is a logo card, not a vehicle photo; the site already uses the vector logo and logo-based favicons.

---

## Video (licensed stock)

The hero video is a 12-second cinematic edit cut from four clips of the same shoot. All four are by **Tima Miroshnichenko** on Pexels, under the [Pexels License](https://www.pexels.com/license/), and all were recorded in 3840×2160 (4K), 25 fps, 16:9.

| Source clip | Time used | Role in the edit |
| --- | --- | --- |
| [6873168 — "A Woman Splashing Soap on the Black Bentley"](https://www.pexels.com/video/a-woman-splashing-soap-on-the-black-bentley-6873168/) | 5.2–9.0 s | Opening wide shot: the detailer steps aside, revealing the foam-covered black Bentley |
| [6872468 — "A Woman Cleaning the Car"](https://www.pexels.com/video/a-woman-cleaning-the-car-6872468/) | 1.8–4.5 s | Over-the-shoulder close shot: the foam cannon jet hitting the black bonnet |
| [6872479 — "Cleaning Black Car"](https://www.pexels.com/video/cleaning-black-car-6872479/) | 6.8–9.4 s | Macro shot: sponge over foam, water beads and reflections on glossy black paint |
| [6873168](https://www.pexels.com/video/a-woman-splashing-soap-on-the-black-bentley-6873168/) | 10.0–14.0 s | Closing wide shot: long foam jet across the fully foam-covered Bentley |

Editing applied to all clips: slowed to 0.87× (1.15× longer, 25 fps kept), scaled from 4K to 1920×1080 with Lanczos, one shared cool colour grade (slight contrast curve, blue shadows, mild vignette, light film grain), subtle slow push-in on the opening shot and slow pull-back on the closing shot. Clip 6872468 is mirrored left-to-right so the foam-cannon jet sits on the right side of the frame, clear of the headline text. The clips are joined with 18-frame (0.72 s) cross-dissolves. The last 0.72 s cross-dissolves back into the exact first frames of the loop, with no cut, black frame or jump at the loop point.

| Local file | Source | Creator | Changes |
| --- | --- | --- | --- |
| `public/media/video/hero-foam-cannon-1080.mp4` | Clips 6873168, 6872468, 6872479 (see above) | Tima Miroshnichenko | 1920×1080, 12.12 s, H.264 High, 25 fps, ~4.4 Mbps (~6.7 MB), no audio, fast-start, seamless loop |
| `public/media/video/hero-foam-cannon-720.mp4` | Same edit | Tima Miroshnichenko | 1280×720, 12.12 s, H.264 High, 25 fps, ~1.3 Mbps (~1.9 MB), served to phones, tablets and save-data users |
| `public/media/video/hero-poster.jpg` | Frame from the graded edit at 00:09.6 | Tima Miroshnichenko | 1920×1080 JPEG, hero poster and fallback |
| `public/og-image.jpg` | Same frame, cropped to 1200×630 | Tima Miroshnichenko | Social share image |
| `public/media/video/hero-still-1.webp` … `hero-still-4.webp` | Frames from the graded edit at 00:00.1, 00:04.4, 00:06.6 and 00:09.6 | Tima Miroshnichenko | 1600×900 WebP stills. They crossfade under the headline while the video loads, and act as the animated fallback when autoplay is blocked or the video cannot load. |

> Note: the stock footage shows a Bentley grille badge and a small wall sign in the garage. These belong to the stock location and cars; they are not Top Tier Mobile Detailing branding and do not imply endorsement.

## Stock photography (services and "Why Top Tier" section only)

All files are in `public/media/images/`. Pexels page URLs follow the pattern `https://www.pexels.com/photo/<slug>-<id>/`.

| Local file | Pexels ID | Creator | What it shows |
| --- | --- | --- | --- |
| `service-exterior-detailing-foam-wash-temecula.webp` | [4876648](https://www.pexels.com/photo/luxury-car-under-foam-at-car-wash-4876648/) | Erik Mclean | Black sports car covered in snow foam in a driveway |
| `service-interior-detailing-cabin-cleaning-temecula.webp` | [6873185](https://www.pexels.com/photo/a-man-in-black-jacket-cleaning-the-seat-of-a-car-6873185/) | Tima Miroshnichenko | Detailer wiping the steering wheel and dashboard |
| `service-full-interior-exterior-detailing-temecula.webp` | [6873174](https://www.pexels.com/photo/a-mercedes-benz-getting-washed-6873174/) | Tima Miroshnichenko | Luxury coupe covered in foam, front view |
| `service-paint-enhancement-machine-polishing-temecula.webp` | [6870296](https://www.pexels.com/photo/a-person-buffing-a-car-6870296/) | Gustavo Fring | Dual-action polisher working on a glossy black fender |
| `service-ceramic-coating-application-temecula.webp` | [29909550](https://www.pexels.com/photo/close-up-of-sleek-car-hood-with-water-droplets-29909550/) | Kagan Karatay | Water beading on a glossy black bonnet |
| `service-maintenance-detailing-mobile-wash-temecula.webp` | [4876652](https://www.pexels.com/photo/4876652/) | Erik Mclean | Car covered in foam outside a home (mobile wash) |
| `why-choose-top-tier-black-luxury-cars-temecula.webp` | [4756885](https://www.pexels.com/photo/black-cars-parked-in-a-garage-4756885/) | SVJAE | Black Lamborghini front with deep gloss paintwork and orange brake calipers (tight crop of a wider workshop photo, to leave out shelving and boxes) |

> Note: some stock photos show vehicles or tools with manufacturer badges or product labels. These are inherent to the stock images.

## Fonts

- **Barlow Condensed** (display) and **Inter** (body) — [Fontsource](https://fontsource.org/), SIL Open Font License 1.1. Bundled locally through npm packages, so no third-party font requests are made at runtime.
- **Cookie** (script lettering in the header logo) — [Google Fonts](https://fonts.google.com/specimen/Cookie), SIL Open Font License 1.1. The words "Top Tier" were converted to vector outlines and are stored inside `public/media/brand/logo-top-tier.svg`; the font file is not shipped with the site.

## Icons & graphics

- UI icons: original inline SVG drawn for this project.
- Header and footer brand logo (`public/media/brand/logo-top-tier.svg`): vector artwork recreated for this site from the owner's supplied logo reference. The car illustration is original SVG path work; the "Top Tier" lettering uses outlined glyphs from the open-license Cookie font; the "MOBILE DETAILING" subtitle uses outlined glyphs from Barlow Condensed (ExtraBold). Background is transparent. The phone number from the owner's reference image is intentionally left out.
- Favicon set (`favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`), Apple touch icon (`apple-touch-icon.png`), `icon-192.png`, `icon-512.png` and `site.webmanifest`: made from the blue car in the header logo (same artwork as `logo-top-tier.svg`) on a dark tile.
- Stylised service-area map: original artwork created for this project.
