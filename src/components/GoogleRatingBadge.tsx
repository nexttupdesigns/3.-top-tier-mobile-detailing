import { site } from '../data/site';
import { useGoogleReviews } from '../hooks/useGoogleReviews';
import { GoogleMark, Stars } from './GoogleBrand';
import { ArrowUpRight } from './Icons';

/**
 * Small Google rating badge shown beside the booking CTA.
 * It renders only when /api/google-reviews returns a verified place with a rating.
 * Without a configured Place ID and API key it stays hidden.
 */
export function GoogleRatingBadge({ className = '' }: { className?: string }) {
  const { reviews: copy } = site;
  const data = useGoogleReviews();
  const place = data?.place;

  if (!place || place.rating === null || !place.total) return null;

  const href = place.mapsUrl || place.writeReviewUrl;
  const rating = place.rating.toFixed(1);

  return (
    <a
      className={`google-badge ${className}`.trim()}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Rated ${rating} out of 5. Based on ${place.total} Google reviews. Open Google reviews.`}
    >
      <GoogleMark className="google-badge__g" />
      <span className="google-badge__body">
        <span className="google-badge__top">
          <span className="google-badge__rating">{rating}</span>
          <Stars rating={place.rating} className="google-badge__stars" />
        </span>
        <span className="google-badge__label">
          Based on {place.total} {copy.basedOn}
        </span>
      </span>
      <ArrowUpRight className="google-badge__icon" />
    </a>
  );
}
