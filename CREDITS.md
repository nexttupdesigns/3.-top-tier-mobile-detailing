# Asset sources & licensing

This site uses two kinds of photography:

- **Business photos (gallery and About section):** real photographs supplied by Top Tier Mobile Detailing and stored locally as WebP files in `public/media/images/`. They were downloaded from the image links the owner supplied (Google Business Profile photo links), converted to WebP (long edge 2000 px, quality 82, metadata removed) and, for the About photo only, cropped to 4:3. No image content was generated, retouched or replaced. The originals are not hotlinked.
- **Licensed stock media (hero video, service cards, "Why Top Tier" photo):** illustrative Pexels assets, not photographs of Top Tier Mobile Detailing work. They are labelled as illustrative where relevant.

The old stock gallery images, the stock before/after comparison and the old stock About photo were removed when the real business photos were added.

**Responsive variants:** the photos in `public/media/images/` also have smaller WebP copies generated from the same original files (PIL, quality 80, no crop or content changes): `-480` and `-960` for gallery photos, `-640`/`-960`/`-1280` for service rows and the About/Why Top Tier photos, and `-480`/`-800` for service cards. They are offered through `srcset`/`sizes` so phones and laptops download lighter files; the original WebP stays as `src` and as the lightbox image. No new stock or generated imagery was added.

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

The hero video is a 13.52-second people-free cinematic edit cut from six clips. All six are on Pexels under the [Pexels License](https://www.pexels.com/license/) and show only vehicles, water, foam and detailing-studio light reflections; no person, face or hand appears in any frame.

| Source clip | Time used | Role in the edit |
| --- | --- | --- |
| [13643113 — "Close up of Cleaning Car"](https://www.pexels.com/video/13643113/) — Erik Mclean (2560×1440, 24 fps) | 2.0–5.7 s | Opening shot: white sports coupe under thick snow foam, pressure-washer jet spraying across the front |
| [13643110 — "Washed Toyota Parked"](https://www.pexels.com/video/13643110/) — Erik Mclean (3840×2160, 24 fps) | 1.2–4.7 s | Foam sheeting off and rinse water running down the nose of the same coupe |
| [6872083 — "Water droplets on a white car after being washed"](https://www.pexels.com/video/6872083/) — Tima Miroshnichenko (3840×2160, 25 fps) | 1.0–3.7 s | Close-up of water beading on washed white paint and the mirror in a dark studio |
| [6159287 — "Close-up video of polished car roof"](https://www.pexels.com/video/6159287/) — Pavel Danilyuk (1920×1080, 29.97 fps) | 1.2–3.6 s | Polished black body panel and glass with studio light-tube reflections |
| [6157780 — black coupe in studio](https://www.pexels.com/video/6157780/) — Pavel Danilyuk (1920×1080, 29.97 fps) | 2.0–4.4 s | Glossy black bonnet, headlight and fender reflecting the studio lights |
| [6157786 — black car flank in studio](https://www.pexels.com/video/6157786/) — Pavel Danilyuk (1920×1080, 29.97 fps) | 2.0–4.4 s | Closing glide along the finished black flank with studio reflections |

Editing applied to the clips: each clip trimmed to the listed range and cropped (tighter crops on the daylight foam clips to focus on the car; light crops on the studio clips to cut background wall space), converted to 25 fps and 1920×1080 with Lanczos, and given per-clip exposure/saturation correction so the daylight foam shots sit next to the dark studio shots. All clips then pass through one shared cool cinematic grade (slight contrast, blue shadows and midtones, mild vignette, light film grain). The six clips are joined with 0.6 s cross-dissolves. The last 0.6 s cross-dissolves back into the exact first frames of the loop, so there is no cut, black frame or jump at the loop point.

| Local file | Source | Creator | Changes |
| --- | --- | --- | --- |
| `public/media/video/hero-detailing-1080.mp4` | Clips 13643113, 13643110, 6872083, 6159287, 6157780, 6157786 (see above) | Erik Mclean, Tima Miroshnichenko, Pavel Danilyuk | 1920×1080, 13.52 s, H.264 High, 25 fps, ~3.6 Mbps (~6.0 MB), no audio, fast-start, seamless loop |
| `public/media/video/hero-detailing-720.mp4` | Same edit | Same creators | 1280×720, 13.52 s, H.264 High, 25 fps, ~1.1 Mbps (~1.9 MB), served to phones, tablets and save-data users |
| `public/media/video/hero-detailing-poster.jpg` | Exact first frame of the graded loop | Same creators | 1920×1080 JPEG, hero poster (shown while the video loads) |
| `public/og-image.jpg` | Frame from the graded edit at 00:00.2, cropped to 1200×630 | Same creators | Social share image |
| `public/media/video/hero-detailing-still-1.webp` … `hero-detailing-still-4.webp` | Frames from the graded edit at 00:00.2, 00:04.4, 00:07.3 and 00:11.0 | Same creators | 1600×900 WebP stills. They crossfade under the headline while the video loads, and act as the animated fallback when autoplay is blocked or the video cannot load. |

> Note: the stock footage shows the Toyota badge on the white coupe, the Mercedes-Benz emblem on the black coupe, and reflections of studio wall graphics in the black paint and glass. These belong to the stock vehicles and studio; they are not Top Tier Mobile Detailing branding and do not imply endorsement.

## Stock photography (services and "Why Top Tier" section only)

All files are in `public/media/images/`. Pexels page URLs follow the pattern `https://www.pexels.com/photo/<slug>-<id>/`.

| Local file | Pexels ID | Creator | What it shows |
| --- | --- | --- | --- |
| `service-exterior-detailing-foam-wash-temecula.webp` | [4876648](https://www.pexels.com/photo/luxury-car-under-foam-at-car-wash-4876648/) | Erik Mclean | Black sports car covered in snow foam in a driveway |
| `service-interior-detailing-cabin-cleaning-temecula.webp` | [35010402](https://www.pexels.com/photo/luxury-car-interior-with-steering-wheel-detail-35010402/) | Andrea Prochilo | Clean black and light leather interior with steering wheel, dashboard and centre console |
| `service-full-interior-exterior-detailing-temecula.webp` | [6873174](https://www.pexels.com/photo/a-mercedes-benz-getting-washed-6873174/) | Tima Miroshnichenko | Luxury coupe covered in foam, front view |
| `service-paint-enhancement-machine-polishing-temecula.webp` | [14615262](https://www.pexels.com/photo/person-polishing-the-surface-of-a-car-14615262/) | Dextar Studio | Gloved hands guiding a dual-action polisher across glossy dark paint; cropped to 4:5, resized 1200×1500 |
| `service-ceramic-coating-application-temecula.webp` | [29909550](https://www.pexels.com/photo/close-up-of-sleek-car-hood-with-water-droplets-29909550/) | Kagan Karatay | Water beading on a glossy black bonnet |
| `service-maintenance-detailing-mobile-wash-temecula.webp` | [5693651](https://www.pexels.com/photo/luxury-car-in-foam-on-outdoor-wash-5693651/) | Jarne Aerts | Foam-covered alloy wheel and rinse water beside a pressure washer hose; cropped to 4:5, resized 1200×1500 |
| `why-choose-top-tier-black-luxury-cars-temecula.webp` | [14231678](https://www.pexels.com/photo/close-up-shot-of-a-car-wheel-during-car-wash-14231678/) | Luke Miller | Foam-covered black alloy wheel with an orange brake caliper during a wash; resized 1400×1050 |

> Note: some stock photos show vehicles or tools with manufacturer badges or product labels. These are inherent to the stock images.

## Fonts

- **Barlow Condensed** (display) and **Inter** (body) — [Fontsource](https://fontsource.org/), SIL Open Font License 1.1. Bundled locally through npm packages, so no third-party font requests are made at runtime.
- **Cookie** (script lettering in the header logo) — [Google Fonts](https://fonts.google.com/specimen/Cookie), SIL Open Font License 1.1. The words "Top Tier" were converted to vector outlines and are stored inside `public/media/brand/logo-top-tier.svg`; the font file is not shipped with the site.

## Icons & graphics

- UI icons: original inline SVG drawn for this project.
- Header and footer brand logo (`public/media/brand/logo-top-tier.svg`): vector artwork recreated for this site from the owner's supplied logo reference. The car illustration is original SVG path work; the "Top Tier" lettering uses outlined glyphs from the open-license Cookie font; the "MOBILE DETAILING" subtitle uses outlined glyphs from Barlow Condensed (ExtraBold). Background is transparent. The phone number from the owner's reference image is intentionally left out.
- Favicon set (`favicon.svg`, `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`), Apple touch icon (`apple-touch-icon.png`), `icon-192.png`, `icon-512.png` and `site.webmanifest`: made from the blue car in the header logo (same artwork as `logo-top-tier.svg`) on a dark tile.
- Stylised service-area map: original artwork created for this project.
- Google Maps embed (Reviews page): the official Google Maps embed code for the Top Tier Mobile Detail listing, supplied by the business owner. Map tiles, listing information and review content shown inside the embed belong to Google and are subject to Google's terms; no map imagery is stored in this repository.
