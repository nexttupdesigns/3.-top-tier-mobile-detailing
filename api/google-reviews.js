// Vercel Serverless Function — GET /api/google-reviews
//
// Returns REAL reviews for the business from the official Google Places API (New).
// The API key stays on the server and is never sent to the browser.
//
// Required environment variables (Vercel → Project → Settings → Environment Variables):
//   GOOGLE_MAPS_API_KEY  Server-side Google Maps Platform key with "Places API (New)" enabled
//   GOOGLE_PLACE_ID      Google Place ID of the verified Top Tier Mobile Detailing profile
//
// If either variable is missing the endpoint answers 200 { configured: false } and the
// reviews section on the website stays hidden. No review content is ever hard-coded here.

const PLACES_ENDPOINT = 'https://places.googleapis.com/v1/places/';
// Ask only for the fields the website needs (keeps the response small).
const FIELD_MASK = 'displayName,rating,userRatingCount,googleMapsUri,reviews';
const EXCERPT_LENGTH = 260;
// Google allows cached place content for up to 30 days. 12 hours keeps reviews fresh within that limit.
const CACHE_CONTROL = 'public, s-maxage=43200, stale-while-revalidate=86400';

function toExcerpt(value) {
  const clean = String(value ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= EXCERPT_LENGTH) return { text: clean, truncated: false };
  const cut = clean.slice(0, EXCERPT_LENGTH);
  const lastSpace = cut.lastIndexOf(' ');
  return { text: `${cut.slice(0, lastSpace > 120 ? lastSpace : EXCERPT_LENGTH).trimEnd()}…`, truncated: true };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ configured: false, error: 'Method not allowed.' });
    return;
  }

  const apiKey = (process.env.GOOGLE_MAPS_API_KEY || '').trim();
  const placeId = (process.env.GOOGLE_PLACE_ID || '').trim();

  if (!apiKey || !placeId) {
    // A normal 200 response keeps the browser console clean while the section stays hidden.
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
      res.status(502).json({ configured: true, error: 'Google reviews are temporarily unavailable.' });
      return;
    }

    const place = await response.json();
    const reviews = (Array.isArray(place.reviews) ? place.reviews : [])
      .map((review) => {
        const excerpt = toExcerpt(review?.originalText?.text ?? review?.text?.text ?? '');
        return {
          author: review?.authorAttribution?.displayName || 'Google user',
          authorUrl: review?.authorAttribution?.uri || null,
          rating: Number(review?.rating) || 0,
          relativeDate: review?.relativePublishTimeDescription || '',
          date: review?.publishTime || null,
          text: excerpt.text,
          truncated: excerpt.truncated,
        };
      })
      .filter((review) => review.text.length > 0);

    res.setHeader('Cache-Control', CACHE_CONTROL);
    res.status(200).json({
      configured: true,
      place: {
        name: place.displayName?.text || '',
        rating: typeof place.rating === 'number' ? place.rating : null,
        total: typeof place.userRatingCount === 'number' ? place.userRatingCount : 0,
        mapsUrl: place.googleMapsUri || null,
        writeReviewUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`,
      },
      reviews,
    });
  } catch (error) {
    console.error('[google-reviews] request failed', error);
    res.status(502).json({ configured: true, error: 'Google reviews are temporarily unavailable.' });
  }
}
