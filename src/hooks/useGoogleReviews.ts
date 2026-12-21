import { useEffect, useState } from 'react';

export interface GoogleReview {
  author: string;
  authorUrl: string | null;
  rating: number;
  relativeDate: string;
  date: string | null;
  text: string;
  /** Google profile photo of the reviewer when Google returns one. */
  photoUrl?: string | null;
  /** True when Google returned a translated version of the review text. */
  translated?: boolean;
  /** Google Maps link to this review when Google returns one. */
  reviewUrl?: string | null;
}

export interface GoogleReviewsResponse {
  configured: boolean;
  place?: {
    name: string;
    rating: number | null;
    total: number;
    mapsUrl: string | null;
    writeReviewUrl: string;
  };
  reviews?: GoogleReview[];
}

const ENDPOINT = '/api/google-reviews';
const TIMEOUT_MS = 8000;

// One request per page load, shared by the reviews section and the booking rating badge.
let cache: GoogleReviewsResponse | null = null;
let pending: Promise<GoogleReviewsResponse | null> | null = null;

function fetchGoogleReviews(): Promise<GoogleReviewsResponse | null> {
  if (cache) return Promise.resolve(cache);
  if (pending) return pending;

  pending = (async () => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(ENDPOINT, { headers: { Accept: 'application/json' }, signal: controller.signal });
      const type = response.headers.get('content-type') || '';
      // On hosts without the API function the route returns HTML: keep the Google Maps listing view (no live cards).
      if (!response.ok || !type.includes('application/json')) return null;
      const json = (await response.json()) as GoogleReviewsResponse;
      if (json?.configured && json.place && Array.isArray(json.reviews) && json.reviews.length > 0) {
        cache = json;
        return json;
      }
      return null;
    } catch {
      // Live review cards are optional. The Google Maps embed and links stay available when offline or not configured.
      return null;
    } finally {
      window.clearTimeout(timer);
      pending = null;
    }
  })();

  return pending;
}

/**
 * Real Google reviews from /api/google-reviews (official Google Places API).
 * Returns null until real data arrives, so nothing invented can ever be shown.
 */
export function useGoogleReviews(): GoogleReviewsResponse | null {
  const [data, setData] = useState<GoogleReviewsResponse | null>(cache);

  useEffect(() => {
    if (cache) {
      setData(cache);
      return;
    }
    let active = true;
    fetchGoogleReviews().then((json) => {
      if (active && json) setData(json);
    });
    return () => {
      active = false;
    };
  }, []);

  return data;
}
