# Top Tier Mobile Detailing — Website

Premium multi-page website for **Top Tier Mobile Detailing**, a mobile automotive detailing business based in Temecula, California. It has the main home page (`/`) and a dedicated Google Reviews page (`/reviews/`).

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
| Google Reviews | `#reviews` | When the Places API is configured: genuine Google rating, count and up to 5 review cards. Otherwise: an "Official Google Maps listing" panel that directs visitors to the dedicated Reviews page and the real Google Maps listing and write-review links. Never shows invented data |
| Reviews page | `/reviews/` | Dedicated Google Reviews page linked from the header, mobile menu and footer: official Google Maps listing embed, **Read Google Reviews** and **Leave a Google Review** buttons, and (when the Places API is configured) rating summary, review feed up to 5 reviews and star filter |
| About | `#about` | Company copy + business photo of the on-site mobile setup |
| Service area | `#service-area` | City list (Temecula, Murrieta, Menifee, Lake Elsinore, Wildomar, Canyon Lake, Perris) + schematic SVG map centred on Temecula |
| Booking | `#booking` | Full inquiry form, validation, loading, success/error and demo mode |
| Contact | `#contact` | Call/text tile with the verified phone, Instagram tile, email (coming soon) and Facebook (coming soon) |
| Footer | — | Navigation, services, service area, contact, copyright, and the small centered credit "Website by Next Up Designs" (plain text, no link; no official Next Up Designs URL exists in the project) |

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

**Responsive sizes:** every gallery photo also has `-480.webp` and `-960.webp` variants in `public/media/images/` (same image, resized to 480 px / 960 px wide, quality 80). `Gallery.tsx` offers them with `srcSet` + `sizes` through `imageSrcSet()` in `src/lib/images.ts`; the original file stays as `src` and the lightbox opens the full-size original. If you add a photo, generate the matching `-480` and `-960` WebP files with the same base name (or change the `variants` map in `src/lib/images.ts`). The Services, About and Why Top Tier images use the same helper with their own widths (480/640/800/960/1280 px, listed in `src/lib/images.ts`). Without the variants the browser falls back to the original `src`.

### 4b. Brand logo

The header and footer logo is `public/media/brand/logo-top-tier.svg`. It is a transparent vector recreation of the owner's logo on a compact horizontal layout: a blue sports sedan, the flowing "Top Tier" script and the blue "MOBILE DETAILING" subtitle. It has no phone number. The `Logo` component (`src/components/Logo.tsx`) displays it at 46 px high on desktop and 40 px on small screens; the width follows the artwork's 286:85 ratio.

To swap in another version of the logo, replace the SVG with the same 286:85 viewBox (or update the `width` / `height` attributes in `Logo.tsx`).

The browser favicons and home-screen icons are made from the car in the same logo: a simplified blue sedan on a dark tile. They are `public/favicon.svg`, `favicon.ico` (16/32/48), `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180×180), `icon-192.png`, `icon-512.png` and `public/site.webmanifest`, all linked from `index.html`.

### 5. Service areas

Edit `site.serviceArea.areas`. Each city has a name and `x` / `y` coordinates on a 600×520 map canvas, plus optional label offsets. Current list: Temecula (home base), Murrieta, Menifee, Lake Elsinore, Wildomar, Canyon Lake and Perris. If you add a city, place it on the canvas; if you only change names, leave coordinates alone. The same city list is used in the section copy, the Footer, the Reviews page copy and the `areaServed` list in the JSON-LD in `index.html`.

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

The Google Reviews experience shows **genuine reviews only**. The `/reviews/` page always embeds the official Google Maps listing for Top Tier Mobile Detail (embed code supplied by the business owner) with clear buttons to open Google Maps and read or leave reviews. It works with no API key. When the optional **Google Places API (New)** connection is configured through `/api/google-reviews` (a Vercel serverless function in `api/google-reviews.js`), the page also shows the live rating summary and up to five review cards. No review, name, date, rating or count is hard-coded in this repository.

Verified business listing supplied by the owner:

- **Listing name:** Top Tier Mobile Detail
- **Google Maps:** https://maps.app.goo.gl/k3QCmxmWUvHZunGaA
- **Place ID:** `ChIJH8J78Fqwb60RLlrnLu8R71Q`
- **Phone:** (951) 823-3207

These values also live in `site.google` in `src/data/site.ts`. Keep `api/google-reviews.js` in sync if the listing ever changes.

### Dedicated Reviews page (`/reviews/`)

The header, mobile menu and footer link to `/reviews/`, a separate static page (`reviews/index.html` + `src/reviews-main.tsx` + `src/components/ReviewsPage.tsx`) built with the same design system. It is a real page URL for search engines and social sharing, with its own title, description, canonical URL and JSON-LD.

- **Always shown (no API key needed):** the hero has **Read Google Reviews** (verified Google Maps listing) and **Leave a Google Review** (Google's write-review form for the Place ID). Below it, a framed official Google Maps embed of the Top Tier Mobile Detail listing sits in a premium panel with the same two buttons and a note that the map may show only a summary, so the buttons open Google Maps for every review and the full profile. The hero also shows the listing name and an "Official Google Maps listing" status.
- **When the API returns real data:** the hero also shows the Google rating summary, and a review browser below the map has a sticky sidebar (listing name, rating, review count, **Read All Reviews**, **Leave a Google Review** and the "Reviews from Google Maps" attribution) and a single-column feed of the loaded reviews. Each card shows the reviewer's avatar or initial, name, star rating, full text, date, "Translated by Google" when applicable and a **Posted on Google** link. Star filter chips (All / 5 stars / 4 stars …) are built only from the reviews that are actually loaded, and the page says so. Below the feed is a note that the Places API returns up to 5 reviews and a link to every review on Google. Calls to action lead to `/booking`, the phone number and the services.
- **When credentials are missing or Google is unavailable:** the Google Maps embed and the two Google buttons stay on the page. No stars, rating, count, review cards or sample reviews are shown. There is no "coming soon" message.
- **Shared card:** `src/components/ReviewCard.tsx` renders each review for both the home section and the `/reviews/` feed, so attribution, translation labels, dates and links stay consistent. `src/lib/navigation.ts` resolves the hash links (`/#services`, etc.) so they work from the Reviews page too.

### Third-party widget providers

Third-party Google review widgets were investigated (Elfsight, Trustindex, Featurable, EmbedSocial, SociableKIT, Taggbox, GR Widget, GetWidget). None is connected: each needs an account, paid plans are usually needed for more than 5–15 reviews, and none was verified against this listing. See [docs/google-reviews-providers.md](docs/google-reviews-providers.md) for the pricing/limits table, the data-source and Google-terms concerns, and a checklist to verify a provider before selecting it.

### What the section shows

- **When the API returns real data:** the current Google rating, total review count, and up to **five** genuine reviews. Each card shows the reviewer's Google avatar (initials fallback), name linked to their Google profile, star rating, full untruncated review text, publication date where available, a "Translated by Google" label when Google returns a translation, and a **Posted on Google** link to the original review (`googleMapsUri`). Buttons: **Read All Reviews** (opens the Google Maps listing) and **Leave a Google Review** (opens Google's official write-review form for this Place ID). Google branding, "Reviews from Google Maps" attribution, the place name and a note that reviews appear in Google's order are shown.
- **When credentials are missing or Google is unavailable:** the section shows an **"Official Google Maps listing"** panel. Its main button leads to the dedicated `/reviews/` page, and the side card links to the real Google Maps listing (**Read Google Reviews**) and Google's write-review form (**Leave a Google Review**). It never shows placeholder reviews, stars or counts. The booking rating badge also stays hidden until real data loads.

### Credentials and setup

The site works without any Google API key (embed + Google Maps links). The live rating summary and review feed need **one** optional server-side credential:

1. In Google Cloud, create (or select) a project, enable **Places API (New)**, and attach a billing account. Place Details with reviews uses the Enterprise + Atmosphere tier; Google's free monthly credit usually covers a small site.
2. Create an API key and restrict it to **Places API (New)**.
3. In **Vercel → Project → Settings → Environment Variables**, add for Production (and Preview if wanted):

   ```bash
   GOOGLE_MAPS_API_KEY=your-server-side-key
   GOOGLE_PLACE_ID=ChIJH8J78Fqwb60RLlrnLu8R71Q
   ```

   `GOOGLE_PLACE_ID` is optional: `api/google-reviews.js` already defaults to this verified Place ID. Never use the `VITE_` prefix, so the key never reaches the browser.
4. Redeploy. Both the home section and the `/reviews/` page add the live rating summary and genuine review cards automatically as soon as the endpoint returns them. The Google Maps embed stays on the page.

### How it works

- `GET /api/google-reviews` → calls `https://places.googleapis.com/v1/places/{PLACE_ID}?languageCode=en` with the field mask `displayName,rating,userRatingCount,googleMapsUri,reviews`.
- The server returns the place name, rating, review count, Maps listing URL, write-review URL, and at most five reviews. Each review carries the reviewer's public Google name, profile URL, avatar photo URL, star rating, publish date, relative date, full text, a `translated` flag and the Google Maps review link (`reviewUrl`).
- The API key is read only on the server (`process.env.GOOGLE_MAPS_API_KEY`) and is never returned to the browser.
- Responses use `Cache-Control: no-store`. Google's Places API terms only allow storing the place ID, so each visit fetches fresh rating and review data from Google; no review content is cached or saved by this site.
- If `GOOGLE_MAPS_API_KEY` is missing, the endpoint answers `200 { configured: false }`. If Google fails, it answers `502`. In both cases the site keeps working: the home section shows the Google listing panel, and `/reviews/` shows the Google Maps embed and review links with no invented data.
- The same data feeds a small Google rating badge beside the booking call to action (left column of the Booking section). It shares one request through `src/hooks/useGoogleReviews.ts`.

### Local development

`npm run dev` and `npm run preview` serve the same function through a small Vite middleware (see `vite.config.ts`). Without `GOOGLE_MAPS_API_KEY` the endpoint answers `{ configured: false }` and the site shows the Google Maps embed and links with no console errors. To test the live review cards locally, put `GOOGLE_MAPS_API_KEY` in `.env.local` (git-ignored) and restart the dev server.

All section copy (eyebrow, heading, button labels, fallback text, ordering note) lives in `site.reviews` in `src/data/site.ts`.

### Google policy compliance

- **Author credit:** each review shows the reviewer's avatar, name and a link to their Google profile, or the review link if Google provides no profile URL. Initials replace a missing or broken avatar.
- **Source access:** every card links to that review on Google Maps via `googleMapsUri`, and the section links to the full listing.
- **Google Maps attribution:** the Google mark and "Reviews from Google Maps" text appear with the rating and with each set of reviews. The Google Maps embed on `/reviews/` is the official embed code supplied by the business owner and is not combined with any non-Google map.
- **Ordering disclosure:** the section notes that reviews appear in the order Google provides them.
- **No caching:** review content is fetched fresh with `Cache-Control: no-store`; only the Place ID is stored.
- **Terms and Privacy:** `/terms.html` and `/privacy.html` (in `public/`, linked in the footer) state the site's terms and privacy practices, credit Google Maps content, and link to Google's Terms of Service and Privacy Policy.

## SEO & domain

The site is currently published on the temporary Vercel URL `https://top-tiermobile-detailing.vercel.app`. When the owner's real domain is ready, replace that URL in:

- `index.html` (canonical link, Open Graph `og:url` / `og:image`, Twitter image, JSON-LD `@id`, `url`, `image`, `logo`)
- `reviews/index.html` (canonical link, Open Graph `og:url`, JSON-LD `@id` / `url` / `isPartOf`)
- `public/robots.txt`
- `public/sitemap.xml`
- `site.siteUrl` in `src/data/site.ts`

What each page includes:

- **Home (`/`):** title `Mobile Detailing Temecula, CA | Top Tier Mobile Detailing`; meta description naming Temecula, Murrieta, Menifee, Lake Elsinore, Wildomar, Canyon Lake and Perris; canonical URL; Open Graph + Twitter cards; `AutomotiveBusiness` JSON-LD (Temecula locality, service catalog, 7 `areaServed` cities, verified `telephone` `+1-951-823-3207`, `sameAs` with the confirmed Instagram profile and the verified Google Maps listing, `hasMap`, no `aggregateRating` and no street address) plus a `WebSite` JSON-LD block linked to the business.
- **Reviews (`/reviews/`):** its own title (`Google Reviews | Top Tier Mobile Detailing, Temecula CA`), its own meta description, canonical URL, Open Graph + Twitter cards, and `CollectionPage` + `BreadcrumbList` JSON-LD that describes only the page. No rating or review count is added to structured data.
- **Site-wide:** `robots.txt` (allows all pages), `sitemap.xml` with `/` and `/reviews/`, semantic heading hierarchy, descriptive alt text and image filenames, a full favicon set (ICO, SVG, 16/32 PNG), Apple touch icon and a web app manifest. **No street address is included in the structured data** (mobile service only), and no email or unconfirmed social profile is listed.

---

## Deploying to Vercel

1. Push the repository to GitHub.
2. In Vercel: **Add New → Project → Import** the repository.
3. Vercel detects Vite automatically. Build command `npm run build`, output directory `dist`.
4. Optional: add `VITE_BOOKING_ENDPOINT` under **Settings → Environment Variables** (Production).
5. Optional, for live Google reviews: add `GOOGLE_MAPS_API_KEY` (and optionally `GOOGLE_PLACE_ID`) under **Settings → Environment Variables** (Production). Never use the `VITE_` prefix for these.
6. Deploy, then point your domain at the project and update the URLs listed in the SEO section.

No `vercel.json` is needed: the build is a static multi-page site (`dist/index.html` and `dist/reviews/index.html`), Vercel serves `/reviews/` from the folder's `index.html`, and the function in `api/` is picked up automatically.

---

## Project structure

```
index.html                  Home page meta tags, Open Graph, JSON-LD structured data
reviews/index.html          Reviews page HTML entry: unique meta tags, canonical, JSON-LD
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
  sitemap.xml                Lists / and /reviews/
  terms.html / privacy.html  Terms and privacy pages (static, with footer credit)
  media/
    video/                  Hero video (1080 / 720), poster
    images/                 Optimised WebP photography + responsive -480/-640/-800/-960/-1280 variants
src/
  data/site.ts              All editable content (contact, services, gallery, areas, reviews copy, credit)
  styles/global.css         Design tokens, layout, components, responsive rules
  lib/
    navigation.ts           Resolves hash links on the home page and prefixes them on /reviews/
    images.ts               srcSet/sizes helper for the responsive WebP variants
  components/
    Header.tsx              Fixed header, scroll state, mobile menu
    Hero.tsx                Full-screen video hero + poster fallback + reduced-motion handling
    Intro.tsx               Trust section + four values
    Services.tsx            Mixed service layouts + service detail dialog
    Gallery.tsx             Portfolio masonry + category filters + lightbox
    WhyChoose.tsx / About.tsx / ServiceArea.tsx (with SVG map)
    GoogleReviews.tsx       Home reviews section: real Google reviews from /api/google-reviews when configured, otherwise a Google listing panel that links to /reviews/
    ReviewsPage.tsx         Dedicated /reviews/ page: hero, official Google Maps embed with Read/Leave review buttons, optional live rating summary and review browser with filters, closing CTA
    ReviewCard.tsx          Shared review card used by the home section (grid) and the Reviews page (feed)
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
  App.tsx / main.tsx        Home page entry
  reviews-main.tsx          Reviews page entry
api/
  google-reviews.js         Vercel serverless function: Google Places API (New) proxy for reviews
docs/
  google-reviews-providers.md  Third-party review widget research (pricing, limits, setup, sources)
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
