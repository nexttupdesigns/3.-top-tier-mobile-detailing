import { site } from '../data/site';
import { useGoogleReviews } from '../hooks/useGoogleReviews';
import { GoogleMark, Stars } from './GoogleBrand';
import { Reveal } from './Reveal';
import { ArrowRight, ArrowUpRight } from './Icons';

/**
 * Genuine Google reviews, loaded from /api/google-reviews (official Google Places API).
 * The section renders only when the API returns real reviews. Otherwise it renders nothing,
 * so no placeholder or invented testimonial can ever appear on the site.
 */
export function GoogleReviews() {
  const { reviews: copy } = site;
  const data = useGoogleReviews();

  if (!data || !data.place) return null;

  const { place, reviews = [] } = data;
  const visible = reviews.slice(0, 6);
  const hasExcerpt = visible.some((review) => review.truncated);

  return (
    <section className="section reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="reviews__head">
          <Reveal>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 id="reviews-title" className="section-title">
              {copy.titleLineOne}
              <br />
              <span className="text-silver">{copy.titleLineTwo}</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="lead">{copy.body}</p>
          </Reveal>
        </div>

        <Reveal className="reviews__summary" delay={60}>
          <div className="reviews__score">
            {place.rating !== null ? (
              <span className="reviews__rating">{place.rating.toFixed(1)}</span>
            ) : null}
            <div className="reviews__score-body">
              {place.rating !== null ? <Stars rating={place.rating} /> : null}
              <p className="reviews__count">
                Based on {place.total} {copy.basedOn}
              </p>
              <span className="reviews__brand">
                <GoogleMark className="reviews__brand-g" />
                Google Reviews
              </span>
            </div>
          </div>
          <div className="reviews__actions">
            {place.mapsUrl ? (
              <a className="btn btn--outline" href={place.mapsUrl} target="_blank" rel="noopener noreferrer">
                {copy.readAll}
                <ArrowUpRight className="btn__icon" />
              </a>
            ) : null}
            <a className="btn btn--primary" href={place.writeReviewUrl} target="_blank" rel="noopener noreferrer">
              {copy.writeReview}
              <ArrowRight className="btn__icon" />
            </a>
          </div>
        </Reveal>

        <ul className="reviews__grid">
          {visible.map((review, i) => (
            <Reveal as="li" key={`${review.author}-${review.date ?? i}`} className="review-card" delay={i * 80}>
              <div className="review-card__top">
                <span className="review-card__avatar" aria-hidden="true">
                  {review.author.trim().charAt(0).toUpperCase() || 'G'}
                </span>
                <span className="review-card__who">
                  <span className="review-card__author">{review.author}</span>
                  {review.relativeDate ? (
                    review.date ? (
                      <time className="review-card__date" dateTime={review.date}>
                        {review.relativeDate}
                      </time>
                    ) : (
                      <span className="review-card__date">{review.relativeDate}</span>
                    )
                  ) : null}
                </span>
                <GoogleMark className="review-card__g" />
              </div>
              <Stars rating={review.rating} className="review-card__stars" />
              <blockquote className="review-card__text">
                <p>{review.text}</p>
              </blockquote>
              <a
                className="review-card__source"
                href={place.mapsUrl || review.authorUrl || place.writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.postedOn}
                <ArrowUpRight className="review-card__source-icon" />
              </a>
            </Reveal>
          ))}
        </ul>

        {hasExcerpt ? <p className="reviews__note">{copy.excerptNote}</p> : null}
      </div>
    </section>
  );
}
