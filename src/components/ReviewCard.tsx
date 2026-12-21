import { site } from '../data/site';
import type { GoogleReview } from '../hooks/useGoogleReviews';
import { GoogleMark, Stars } from './GoogleBrand';
import { ArrowUpRight } from './Icons';
import { Reveal } from './Reveal';

export function formatReviewDate(review: GoogleReview): string {
  if (review.date) {
    const parsed = new Date(review.date);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  }
  return review.relativeDate;
}

interface ReviewCardProps {
  review: GoogleReview;
  /** Google Maps listing URL, used when a review has no link of its own. */
  listingUrl: string;
  /** Stagger index for the entrance animation on the home page grid. */
  index?: number;
  /** Larger single-column card used in the Reviews page feed (always visible, no reveal wait). */
  feed?: boolean;
}

/**
 * One genuine Google review. Shared by the home page section and the /reviews/ feed so both show
 * the same author credit, full text, publish date, translation label and source link.
 */
export function ReviewCard({ review, listingUrl, index = 0, feed = false }: ReviewCardProps) {
  const { reviews: copy } = site;
  const dateLabel = formatReviewDate(review);
  const authorHref = review.authorUrl || review.reviewUrl || listingUrl;
  const initial = review.author.trim().charAt(0).toUpperCase() || 'G';

  const content = (
    <>
      <div className="review-card__top">
        <a
          className="review-card__avatar"
          href={authorHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${review.author} on Google (opens in a new tab)`}
        >
          {review.photoUrl ? (
            <img
              src={review.photoUrl}
              alt=""
              decoding="async"
              referrerPolicy="no-referrer"
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
            />
          ) : null}
          <span aria-hidden="true">{initial}</span>
        </a>
        <span className="review-card__who">
          <a
            className="review-card__author"
            href={authorHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {review.author}
          </a>
          {dateLabel ? (
            review.date ? (
              <time className="review-card__date" dateTime={review.date}>
                {dateLabel}
              </time>
            ) : (
              <span className="review-card__date">{dateLabel}</span>
            )
          ) : null}
          {review.translated ? <span className="review-card__translated">Translated by Google</span> : null}
        </span>
        <GoogleMark className="review-card__g" />
      </div>
      <Stars rating={review.rating} className="review-card__stars" />
      {review.text ? (
        <blockquote className="review-card__text">
          <p>{review.text}</p>
        </blockquote>
      ) : null}
      <a
        className="review-card__source"
        href={review.reviewUrl || listingUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${copy.postedOn} — ${review.author} (opens in a new tab)`}
      >
        {copy.postedOn}
        <ArrowUpRight className="review-card__source-icon" />
      </a>
    </>
  );

  if (feed) {
    return <li className="review-card review-card--feed">{content}</li>;
  }

  return (
    <Reveal as="li" className="review-card" delay={index * 80}>
      {content}
    </Reveal>
  );
}
