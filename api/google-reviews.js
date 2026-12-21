// Vercel Serverless Function — GET /api/google-reviews
//
// Returns REAL reviews for Top Tier Mobile Detailing from the official Google Places API (New).
// The API key stays on the server and is never sent to the browser.
//
// Environment variables (Vercel → Project → Settings → Environment Variables):
//   GOOGLE_MAPS_API_KEY  Required. Server-side Google Maps Platform key with "Places API (New)" enabled.
//   GOOGLE_PLACE_ID      Optional. Defaults to the verified Top Tier Mobile Detail place below.
//
// Without GOOGLE_MAPS_API_KEY the endpoint answers 200 { configured: false }. The /reviews/ page
// then shows the official Google Maps listing embed and Google Maps links, and the home page
// directs visitors to it. No review content is hard-coded here and no API key ever leaves the server.

const PLACES_ENDPOINT = 'https://places.googleapis.com/v1/places/';
// Verified Top Tier Mobile Detail listing (Temecula, CA) — provided by the business owner.
const DEFAULT_PLACE_ID = 'ChIJH8J78Fqwb60RLlrnLu8R71Q';
// Owner-supplied Google Maps listing link, used only if Google omits googleMapsUri.
const LISTING_URL = 'https://maps.app.goo.gl/k3QCmxmWUvHZunGaA';
// Ask only for the fields the website needs (keeps the response small).
const FIELD_MASK = 'displayName,rating,userRatingCount,googleMapsUri,reviews';
const REVIEW_LIMIT = 5;
// Google Maps Platform terms do not allow caching Places content (only the place ID may be stored).
// Every request fetches fresh data from Google. Set Cache-Control: no-store on all responses.

function cleanText(value) {
  return String(value ?? '').replace(/\r\n/g, '\n').trim();
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.setHeader('Cache-Control', 'no-store');
    res.status(405).json({ configured: false, error: 'Method not allowed.' });
    return;
  }

  const apiKey = (process.env.GOOGLE_MAPS_API_KEY || '').trim();
  const placeId = (process.env.GOOGLE_PLACE_ID || '').trim() || DEFAULT_PLACE_ID;

  if (!apiKey) {
    // A normal 200 response keeps the browser console clean while the site shows its fallback.
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ configured: false });
    return;
  }

  try {
    const response = await fetch(`${PLACES_ENDPOINT}${encodeURIComponent(placeId)}?languageCode=en`, {
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': FIELD_MASK,
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error('[google-reviews] Places API error', response.status, detail.slice(0, 300));
      res.setHeader('Cache-Control', 'no-store');
      res.status(502).json({ configured: true, error: 'Google reviews are temporarily unavailable.' });
      return;
    }

    const place = await response.json();
    const mapsUrl = typeof place.googleMapsUri === 'string' && place.googleMapsUri ? place.googleMapsUri : LISTING_URL;

    const reviews = (Array.isArray(place.reviews) ? place.reviews : [])
      .slice(0, REVIEW_LIMIT)
      .map((review) => {
        const localizedText = cleanText(review?.text?.text);
        const originalText = cleanText(review?.originalText?.text);
        const localizedLanguage = review?.text?.languageCode || '';
        const originalLanguage = review?.originalText?.languageCode || '';
        const translated = Boolean(
          localizedText && originalText && localizedLanguage && originalLanguage && localizedLanguage !== originalLanguage,
        );
        return {
          author: review?.authorAttribution?.displayName || 'Google user',
          authorUrl: review?.authorAttribution?.uri || null,
          photoUrl: review?.authorAttribution?.photoUri || null,
          rating: Number(review?.rating) || 0,
          relativeDate: review?.relativePublishTimeDescription || '',
          date: review?.publishTime || null,
          text: localizedText || originalText,
          translated,
          reviewUrl: review?.googleMapsUri || mapsUrl,
        };
      });

    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      configured: true,
      place: {
        name: place.displayName?.text || '',
        rating: typeof place.rating === 'number' ? place.rating : null,
        total: typeof place.userRatingCount === 'number' ? place.userRatingCount : 0,
        mapsUrl,
        writeReviewUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`,
      },
      reviews,
    });
  } catch (error) {
    console.error('[google-reviews] request failed', error);
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ configured: true, error: 'Google reviews are temporarily unavailable.' });
  }
}
