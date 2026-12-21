# Top Tier Mobile Detailing — Website

Premium single-page website for **Top Tier Mobile Detailing**, a mobile automotive detailing business based in Temecula, California.

Built with React 19, TypeScript and Vite. No runtime backend is required. The site is a static build that deploys directly to Vercel (or any static host).

---

## Quick start

```bash
npm install
npm run dev       # local dev server on http://localhost:3000
npm run build     # type-check + production build into dist/
npm run preview   # preview the production build on http://localhost:3000
```

Requires Node.js 20.19+ (or 22.12+).

---

## What is on the page

| Section | Anchor | Notes |
| --- | --- | --- |
| Header | — | Transparent over the hero, solid on scroll, full-screen mobile menu |
| Cinematic hero | `#top` | Full-screen autoplaying, muted, looping foam-cannon video with poster fallback, animated film stills while loading or when autoplay is blocked, and automatic retry |
| Trust / values | `#intro` | Four values |
| Services | `#services` | Six services, mixed layouts, detail dialog with "Book This Service" |
| Gallery | `#work` | Portfolio masonry of business-supplied photos, category filters (All / Exterior / Interior / Details), lightbox |
| Why Top Tier | `#why` | Five reasons + black supercar image |
| Google Reviews | `#reviews` | **Real reviews when connected; otherwise an honest "coming soon" state with a reserved Google listing link area** (see below) |
| About | `#about` | Company copy + business photo of the on-site mobile setup |
| Service area | `#service-area` | City list + schematic SVG map centred on Temecula |
| Booking | `#booking` | Full inquiry form, validation, loading, success/error and demo mode |
| Contact | `#contact` | Call/text tile with the verified phone, Instagram tile, email (coming soon) and Facebook (coming soon) |
| Footer | — | Navigation, services, service area, contact, copyright |

---

## Editing your content

Almost everything is in one file: **`src/data/site.ts`**.

### 1. Contact details

Verified details are set at the top of `src/data/site.ts`:

```ts
contact: {
  phone: '+19518233207',          // used for the click-to-call link (tel:+19518233207)
  phoneDisplay: '(951) 823-3207', // text shown on the page
  email: '',                      // not provided yet — shown as "Coming Soon"
},
```

The phone number is clickable in the header, mobile menu, booking sidebar, Contact section and Footer. Any value left as `''` (currently the email) is shown as a clearly disabled **"Coming Soon"** state. Nothing is invented.

### 1b. Social profiles

Social links live in `site.social.profiles` in `src/data/site.ts`:

```ts
social: {
  pendingLabel: 'Social profiles coming soon',
  profiles: [
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/top.tier.mobiledetailing/' },
    { id: 'facebook', label: 'Facebook', url: '' },
    { id: 'tiktok', label: 'TikTok', url: '' },
    { id: 'google', label: 'Google Business Profile', url: '' },
    { id: 'youtube', label: 'YouTube', url: '' },
  ],
}
```

- Add the **full profile URL** only after the owner confirms the exact, business-owned account. Leave `''` while it is unknown — nothing is guessed and no similarly named business is linked.
- A confirmed profile shows as a clickable icon (new tab, `rel="noopener noreferrer"`) in the header (desktop), the mobile menu and the Footer. Instagram also has a Contact tile; Facebook has a "coming soon" tile. TikTok, Google Business Profile and YouTube appear as Contact tiles too once a URL is set.
- The **Google Business Profile** URL does not need to be typed: when `GOOGLE_PLACE_ID` is configured (see Google Reviews below), the verified profile link from the Places API is used automatically.
- **Structured data (`sameAs`)**: after the URLs are confirmed, add them to `site.social.profiles` and add the same URLs as `"sameAs": [ ... ]` inside the `AutomotiveBusiness` object in `index.html` (a reminder comment sits next to it). Never add unverified profiles.

### 2. Pricing

Each service has `priceFrom: null`. Leave it as `null` to show **"Pricing on request"**, or set a starting price such as `priceFrom: '$149'` and it will show **"From $149"** on the card and in the service dialog.

### 3. Services

Each entry in `site.services` has a name, short description, long description, "What's included" list, optional note, price placeholder, and image path + alt text. The layout assigns positions automatically: the first two services are large alternating rows, the third is the full-width feature, and the last three are tall cards.

### 4. Gallery

`site.work.items` holds the gallery images (`id`, `category`, `title`, `alt`, `image`, `width`, `height`). Categories are `exterior`, `interior` and `details`; the filter bar offers All / Exterior / Interior / Details. The gallery uses a CSS multi-column (masonry-style) layout: each card keeps the photo's real aspect ratio, so no photo is cropped. `width` and `height` are the real pixel size of each WebP file.

The gallery currently contains ten real business photos supplied by the owner, stored locally in `public/media/images/` as WebP (long edge 2000 px, quality 82). To add or replace photos:

1. Optimise the image to WebP and put it in `public/media/images/`.
2. Add or update the entry in `site.work.items` with the local path, real `width` / `height`, a factual title and descriptive alt text that describes only what is visible.
3. Keep the item order balanced: the multi-column layout fills columns in order, and the current order balances column heights at 3 columns (desktop) and 2 columns (tablet / phone).
4. `work.disclaimer` states that the gallery photos were supplied by Top Tier Mobile Detailing. The Footer credit says "Photography: business photos and licensed stock imagery for illustration" because the service and "Why Top Tier" sections still use licensed stock images (see CREDITS.md).

### 4b. Brand logo

The header and footer logo is `public/media/brand/logo-top-tier.svg`. It is a transparent vector recreation of the owner's logo on a compact horizontal layout: a blue sports sedan, the flowing "Top Tier" script and the blue "MOBILE DETAILING" subtitle. It has no phone number. The `Logo` component (`src/components/Logo.tsx`) displays it at 46 px high on desktop and 40 px on small screens; the width follows the artwork's 286:85 ratio.

To swap in another version of the logo, replace the SVG with the same 286:85 viewBox (or update the `width` / `height` attributes in `Logo.tsx`).

The browser favicons and home-screen icons are made from the car in the same logo: a simplified blue sedan on a dark tile. They are `public/favicon.svg`, `favicon.ico` (16/32/48), `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180×180), `icon-192.png`, `icon-512.png` and `public/site.webmanifest`, all linked from `index.html`.

### 5. Service areas

Edit `site.serviceArea.areas`. Each city has a name and `x` / `y` coordinates on a 600×520 map canvas, plus optional label offsets. If you add a city, place it on the canvas; if you only change names, leave coordinates alone.

### 6. About section

`site.about.paragraphs` holds the company copy. Add a personal note in `about.ownerNote` and it appears as a pull quote instead of the default brand line.

### 7. Video

Replace `public/media/video/hero-detailing-1080.mp4`, `hero-detailing-720.mp4`, `hero-detailing-poster.jpg` and `hero-detailing-still-1.webp` … `hero-detailing-still-4.webp` with your own footage (H.264 MP4, no audio, 8–15 s loop, 16:9), or update the paths in `hero.videoDesktop`, `hero.videoMobile`, `hero.poster` and `hero.stills` in `site.ts`. If you change the file names, also update the poster preload link in `index.html`.

The current hero is a 13.52 s seamless-loop edit cut from licensed Pexels footage with no people on screen: thick snow foam on a coupe under a pressure-washer jet, foam rinsing off, water beading on washed paint, and studio light reflections on polished black paintwork. See [CREDITS.md](CREDITS.md) for the exact source clips and edits.

**Playback behaviour (`Hero.tsx`):**

- The film plays by itself on desktop, tablet and phone: `autoplay`, `muted`, `loop` and `playsinline`, with no play button and no click-to-play step. Before any `play()` call the `<video>` element gets `muted`, `defaultMuted`, `playsInline` and the matching `muted` / `playsinline` attributes, then `video.play()` is called directly and its Promise is handled. The poster shows while the video loads; the video fades in only when frames are really moving (the `playing` event, advancing `timeupdate` frames, or the watchdog).
- If `play()` is rejected, the exact reason is kept on the hero (`data-video-state` and `data-video-reason` attributes), on the video (`data-play-failure`), and in one `console.warn` message with the error name and message. `NotAllowedError` means the browser blocked autoplay: the hero crossfades four film stills and the first real `pointerdown`, `pointerup`, `click`, `touchstart`, `touchend` or `keydown` anywhere on the page calls `play()` again. No button and no simulated click is used. `AbortError` is treated as an interrupted attempt (hidden tab, scrolled away, source reload) and retried when the hero is visible again. Other errors and media errors (`MEDIA_ERR_NETWORK`, `MEDIA_ERR_DECODE`, `MEDIA_ERR_SRC_NOT_SUPPORTED`) are recorded, and the source is reloaded up to three times with a short delay while the stills stay up.
- The video pauses when the hero is off screen or the tab is hidden and resumes when it returns. An unexpected pause while the hero is visible clears the playing state and retries after 300 ms, so a frozen frame is never shown as if it were playing.
- `prefers-reduced-motion: reduce` never blocks the hero film: it still loads and autoplays (muted, inline) like for every other visitor. The preference only removes non-essential animation: entrance motion, scroll reveals, smooth scrolling, the stills rotation/push-in, and the fade transitions. The hero reports the preference as `data-reduced-motion="true|false"`.

---

## Booking form

The form validates every field in the browser (required fields, phone, email, vehicle year, date not in the past), shows inline errors with `aria-invalid` / `aria-describedby`, focuses the first invalid field, shows a loading state, blocks double submissions, and offers a success/error/retry flow.

### Demo mode vs. connected mode

- **No endpoint set (default):** the form runs in **demo mode**. A blue notice tells visitors the form is not connected yet. After a valid submit, a confirmation panel states clearly that the request was **not sent**, shows what would have been sent, and offers "Start a New Request".
- **Endpoint set:** the form sends a JSON `POST` to that URL and shows a real success message on `2xx`, or an error message with retry on failure.

To connect a backend, create `.env` (or add the variable in Vercel → Project → Settings → Environment Variables):

```bash
VITE_BOOKING_ENDPOINT=https://formspree.io/f/your-form-id
```

See `.env.example`. Works with any endpoint that accepts JSON, such as Formspree, Basin, Getform, or your own API route. Payload fields:

```json
{
  "fullName": "", "phone": "", "email": "",
  "vehicleYear": "", "vehicleMake": "", "vehicleModel": "",
  "service": "", "preferredDate": "", "preferredTime": "",
  "location": "", "notes": "",
  "source": "top-tiermobile-detailing.vercel.app", "submittedAt": "ISO-8601"
}
```

A hidden honeypot field is included for spam protection. No booking data is stored by this site itself. Rebuild/redeploy after changing the environment variable.

---

## Google Reviews

The Google Reviews section shows **real reviews only**. It is driven by `/api/google-reviews`, a small Vercel serverless function in `api/google-reviews.js` that calls the official **Google Places API (New)**. No review, name, rating or count is written into this repository. Until the API returns genuine data, the section shows a polished, clearly labelled "Google Business Profile coming soon" state with a link area reserved for the verified Google listing — never placeholder reviews, stars or counts.

When the owner supplies the verified Google Business Profile URL, add it to `site.social.profiles` (the `google` entry) in `src/data/site.ts`: the reserved link area then becomes a live link immediately, even before the Places API is connected. Add the same verified URL to `sameAs` in `index.html`.

### What the owner must provide

1. **The Google Business Profile link (or Place ID)** of the verified Top Tier Mobile Detailing listing. There are look-alike listings in Temecula, so the Place ID must come from the owner's own profile.
2. **A Google Maps Platform API key** with **Places API (New)** enabled and a billing account attached (Google's Places API is a paid service; Place Details with reviews uses the Enterprise + Atmosphere tier; Google's free monthly credit usually covers a small site). Restrict the key to Places API (New).

### Setup

1. Find the Place ID: [Google Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id).
2. In Vercel → Project → **Settings → Environment Variables**, add for Production (and Preview if wanted):

   ```bash
   GOOGLE_MAPS_API_KEY=your-server-side-key
   GOOGLE_PLACE_ID=ChIJ...
   ```

   Do not use the `VITE_` prefix for these. They are read only on the server and never reach the browser.
3. Redeploy. As soon as the endpoint returns genuine reviews, the coming-soon state between **Why Top Tier** and **About** is replaced by the live rating summary and review cards.

### How it works

- `GET /api/google-reviews` → calls `https://places.googleapis.com/v1/places/{PLACE_ID}` with the field mask `displayName,rating,userRatingCount,googleMapsUri,reviews`.
- The response contains the overall rating, total review count, up to **five** reviews (the Places API returns a maximum of five per place), each with the reviewer's public Google name, star rating, publish date, relative date and text trimmed to a short excerpt.
- "Read All Google Reviews" links to the profile (`googleMapsUri`); "Leave Us a Review" opens Google's write-review form for the Place ID.
- The same data also feeds a small Google rating badge beside the booking call to action (left column of the Booking section). The badge stays hidden until verified data loads; both places share one request through `src/hooks/useGoogleReviews.ts`.
- Responses are cached for 12 hours at the edge (`s-maxage=43200`), within Google's 30-day caching limit.
- If the variables are missing the endpoint answers `200 { configured: false }`; if Google fails it answers `502`. In both cases the website section stays hidden and nothing breaks.

### Local development

`npm run dev` and `npm run preview` serve the same function through a small Vite middleware (see `vite.config.ts`), so the endpoint behaves exactly as it does on Vercel. Without the two variables it answers `{ configured: false }` and the section shows its coming-soon state with no console errors. To test real reviews locally, put `GOOGLE_MAPS_API_KEY` and `GOOGLE_PLACE_ID` in `.env.local` (git-ignored) and restart the dev server.

All section copy (eyebrow, heading, button labels) lives in `site.reviews` in `src/data/site.ts`.

## SEO & domain

The site is currently published on the temporary Vercel URL `https://top-tiermobile-detailing.vercel.app`. When the owner's real domain is ready, replace that URL in:

- `index.html` (canonical link, Open Graph `og:url` / `og:image`, Twitter image, JSON-LD `@id`, `url`, `image`, `logo`)
- `public/robots.txt`
- `public/sitemap.xml`
- `site.siteUrl` in `src/data/site.ts`

Included out of the box: unique title and meta description targeting mobile detailing in Temecula, Open Graph + Twitter cards, semantic headings, descriptive alt text and image filenames, `AutomotiveBusiness` JSON-LD with Temecula address locality, service catalog, `areaServed` cities, the verified `telephone` (`+1-951-823-3207`) and `sameAs` with only the confirmed Instagram profile, `robots.txt`, `sitemap.xml`, a full favicon set (ICO, SVG, 16/32 PNG), Apple touch icon and a web app manifest for home-screen icons. **No street address is included in the structured data** (mobile service only), and no email or unconfirmed social profile is listed.

---

## Deploying to Vercel

1. Push the repository to GitHub.
2. In Vercel: **Add New → Project → Import** the repository.
3. Vercel detects Vite automatically. Build command `npm run build`, output directory `dist`.
4. Optional: add `VITE_BOOKING_ENDPOINT` under **Settings → Environment Variables** (Production).
5. Deploy, then point your domain at the project and update the URLs listed in the SEO section.

No `vercel.json` is needed because the site is a static single page with hash links only.

---

## Project structure

```
index.html                  Meta tags, Open Graph, JSON-LD structured data
public/
  media/brand/
    logo-top-tier.svg       Header and footer brand logo (vector, transparent)
  favicon.ico               Favicon for older browsers (16/32/48)
  favicon.svg               Vector favicon (blue car from the logo)
  favicon-16x16.png
  favicon-32x32.png
  apple-touch-icon.png      iOS home-screen icon (180x180)
  icon-192.png / icon-512.png  Android / PWA icons (site.webmanifest)
  site.webmanifest
  og-image.jpg              Social share image (1200×630)
  robots.txt
  sitemap.xml
  media/
    video/                  Hero video (1080 / 720), poster
    images/                 Optimised WebP photography
src/
  data/site.ts              All editable content (contact, services, gallery, copy)
  styles/global.css         Design tokens, layout, components, responsive rules
  components/
    Header.tsx              Fixed header, scroll state, mobile menu
    Hero.tsx                Full-screen video hero + poster fallback + reduced-motion handling
    Intro.tsx               Trust section + four values
    Services.tsx            Mixed service layouts + service detail dialog
    Gallery.tsx             Portfolio masonry + category filters + lightbox
    WhyChoose.tsx / About.tsx / ServiceArea.tsx (with SVG map)
    GoogleReviews.tsx       Real Google reviews from /api/google-reviews, or an honest coming-soon state with a reserved Google listing link area until configured
    GoogleRatingBadge.tsx   Small Google rating badge beside the booking CTA (hidden until configured)
    GoogleBrand.tsx         Google "G" mark and accessible star row
    SocialLinks.tsx         Confirmed social profile icons (header, mobile menu, Footer) + shared profile hook
    Booking.tsx             Form validation + demo/connected submit
    Contact.tsx / Footer.tsx
    Logo.tsx               Brand logo lockup (SVG asset in public/media/brand/)
  hooks/
    useModal.ts             Scroll lock, Escape, focus trap + restore for dialogs
    useGoogleReviews.ts     One shared, cached request to /api/google-reviews
    useBodyScrollLock.ts
    useEscapeKey.ts
  App.tsx / main.tsx
api/
  google-reviews.js         Vercel serverless function: Google Places API (New) proxy for reviews
CREDITS.md                  Asset sources, licenses and edits
```

---

## Motion & accessibility

- Scroll reveals use `IntersectionObserver` and run once.
- `prefers-reduced-motion: reduce` disables scroll reveals, smooth scrolling, entrance animations, stills motion and transition durations. The hero film still autoplays muted as the background; it is not gated on the motion preference.
- Service dialog, lightbox and mobile menu lock page scroll, trap focus, close on Escape and restore focus.
- Skip link, landmark elements, labelled controls, `aria-expanded` / `aria-pressed` / `aria-invalid`, visible focus outlines, touch targets of at least 44 px.

## Assets & licensing

See [CREDITS.md](CREDITS.md) for every photo, video, font and their licenses. The gallery and About photo are real business photos supplied by Top Tier Mobile Detailing. The service cards, "Why Top Tier" image and hero video are licensed stock media used for illustration.
