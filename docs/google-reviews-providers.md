# Google Reviews widget providers — review

Checked on December 21, 2026. Prices and limits come from each provider's public pages and can change.

## Summary

- **Current setup:** the `/reviews/` page always shows the official **Google Maps listing embed** supplied by the business owner, plus **Read Google Reviews** and **Leave a Google Review** buttons that open Google Maps directly. It never shows invented ratings, counts or reviews. Separately, the site keeps the official **Google Places API (New)** integration through `/api/google-reviews` with the owner-supplied Place ID `ChIJH8J78Fqwb60RLlrnLu8R71Q`; when the server-side `GOOGLE_MAPS_API_KEY` variable is set in Vercel, the page also shows the live rating summary and up to five review cards. Without the key, the embed and the Google links are shown with no "coming soon" message.
- **Five-review limit:** the Places API returns **at most five reviews** and has no pagination. The site shows those five, in the order Google provides them, and links to the full listing on Google Maps for every other review.
- **Third-party widgets:** none is connected or needed now that the official Google Maps embed is on the Reviews page. A widget needs an account (usually a paid plan for more than 5–15 reviews) and a live check against the real listing before its output can be trusted. **No provider below was verified against the Top Tier Mobile Detail listing.**
- **Data source and terms:** providers that show many more than five reviews without the owner's Google account are not using the plain public Places API. Most do not disclose where they get the data. That makes Google terms compliance uncertain and should be checked before use.
- **Fully official route for more than five reviews:** the Google Business Profile API returns all reviews, but it needs the listing owner's Google sign-in, a Google Cloud project with the API approved, and a server to hold the OAuth token. It is not a static-site drop-in. Widgets are the simpler option if the owner accepts a third-party script and its data-source risk.

## Provider comparison

| Provider | Free plan | Paid plans (list price) | Reviews shown | Can target a listing by Place ID? | Notes |
| --- | --- | --- | --- | --- | --- |
| **Elfsight** | $0: 1 widget, 200 views/month | Basic $6/mo, Pro $12/mo, Premium $24/mo, Enterprise from $42/mo (annual discounts exist) | Up to 100 most recent reviews on every plan (limited by widget views) | Yes: Place ID, business name/address or Google Maps URL | No Google login. Uses a JS script; adds an Elfsight cookie and Cloudflare cookies. Staff say data comes from an unnamed third-party service, not Google scraping, but not from the public Places API alone. |
| **Trustindex** | Free WordPress plugin: 1 profile, 1 widget, up to 10 reviews, manual refresh every 10 days | Single $65/yr, Pro $125/yr, Ultimate $349/yr (hosted widget; marketing says unlimited reviews; terms list 3/10/200 Google URLs) | Up to 10 on free WordPress plugin; unlimited per marketing on paid hosted plans | Yes: business name, Google Maps URL or Place ID | No Google owner login described. External `cdn.trustindex.io` script for hosted widgets; cookie behaviour for hosted widgets is not clearly documented. Data source not disclosed. |
| **Featurable** | $0: 1 widget, 1 Google location, 15 reviews, unlimited views | Pro $29/mo billed annually ($348/yr); Enterprise $79/mo billed annually | 15 reviews on free; unlimited on Enterprise | **No** documented Place ID / Maps URL target | Sign in with Google and pick a location your Google account manages. **Not suitable when the site owner cannot access the listing's Google account.** |
| **EmbedSocial** | $0: 500 views/month, 1 source | Pro $29/mo (checkout shows annual discounts), Pro Plus $49/mo, Premium $99/mo | Review limits depend on plan/source | Not documented for an ownerless listing | Requires connecting the Google account that manages the listing (review sources are connected accounts). **Not suitable without owner access.** |
| **SociableKIT** | $0: 1 widget, 2,000 views/month, up to 100 reviews, manual sync, SociableKIT branding | Pro $10/mo, Business $40/mo, Enterprise $500/mo | Up to 100 on free; unlimited on paid | Yes: search the business or enter the Place ID | Vendor says it pulls up to 30 reviews per sync and keeps earlier ones, so the feed grows over time. No Google login. External script; data source not disclosed. |
| **Taggbox** | $0: 1 feed, 300 views/month, 100 posts, updates once a day | Starter $19/mo (billed yearly $228), higher tiers exist | Plan-based post limits (100 free, 5,000 Starter) | Not verified for Place ID | Supports Google reviews as a source. External script; data source not disclosed. |
| **GR Widget** | $0: 1 website, 1 profile, 3 widgets, up to 10 reviews, monthly sync, GR Widget branding | Site $5.99/mo (or $4.75/mo billed yearly), higher plans Unlimited reviews with daily sync | 10 free, 30 on Site, unlimited on Business/Agency | Listing lookup; no Google login or API key claimed | Data source not disclosed. Its own enterprise FAQ says a data provider's caching and attribution rights must still be checked. |
| **GetWidget** | $0: 2 widgets, 250 views/month | Lite $3/mo, Standard $12/mo, Plus $24/mo (billed yearly) | Plan-based widget views; review-count limit not stated | Not verified | Content refresh every 24 hours (3 hours on Plus). Not verified for this listing. |

## What to check before selecting a provider

1. **Correct listing:** enter Place ID `ChIJH8J78Fqwb60RLlrnLu8R71Q` (or the Maps link) and confirm the widget shows "Top Tier Mobile Detail", the correct phone and the same rating and review count as Google Maps.
2. **Genuine content:** compare several reviews with the live Google listing. Confirm names, dates, stars and text match, and that the widget is not adding its own "sample" or generated reviews.
3. **Coverage:** confirm how many reviews the plan shows and how often it syncs. A growing feed is not the same as a complete history.
4. **Google terms:** ask the provider in writing where the review data comes from, how caching is handled and how attribution and review links are shown. Do not use a provider that scrapes Google in breach of its terms.
5. **Privacy and speed:** check the cookies and third-party requests the widget adds, update `/privacy.html` if needed, and measure page speed with the widget enabled.
6. **Cost and exit:** confirm the total yearly cost and what happens to the reviews if you stop paying.

## Sources

- Elfsight pricing: https://elfsight.com/google-reviews-widget/pricing · listing setup: https://help.elfsight.com/article/164-ways-to-set-your-google-place-in-elfsight-google-reviews-widget · review limit: https://help.elfsight.com/article/1770-troubleshooting-issues-with-your-google-reviews-widget · data source statement: https://community.elfsight.com/t/how-does-the-elfsight-review-widget-not-violate-googles-terms/179958 · GDPR/cookies: https://help.elfsight.com/article/418-elfsight-and-gdpr
- Trustindex: https://www.trustindex.io/prices · https://www.trustindex.io/terms-of-use · https://www.trustindex.io/platforms/wordpress · https://www.trustindex.io/display-reviews/connect-platforms
- Featurable: https://featurable.com/pricing · https://featurable.com/docs/getting-started
- EmbedSocial: https://embedsocial.com/pricing
- SociableKIT: https://www.sociablekit.com/google-reviews-widget · https://www.sociablekit.com/free-widgets/free-google-reviews-widget-website · https://www.sociablekit.com/tutorials/embed-google-reviews-website
- Taggbox: https://taggbox.com/price/widget-price
- GR Widget: https://grwidget.com/pricing · https://grwidget.com/features · https://grwidget.com/enterprise
- GetWidget: https://getwidget.com/pricing
- Google Maps Platform terms (Place ID storage only; no Places content caching): https://cloud.google.com/maps-platform/terms/maps-service-terms
- Google Places API policies: https://developers.google.com/maps/documentation/places/web-service/policies
