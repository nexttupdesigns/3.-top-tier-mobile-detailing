import { site } from '../data/site';
import { useGoogleReviews } from '../hooks/useGoogleReviews';
import { GoogleMark, Stars } from './GoogleBrand';
import { Reveal } from './Reveal';
import { ArrowRight, ArrowUpRight, Check } from './Icons';

/**
 * Genuine Google reviews, loaded from /api/google-reviews (official Google Places API).
 * When real reviews are configured and returned, the rating summary and review cards render.
 * Otherwise the section shows an honest "coming soon" design with a link area reserved for the
 * verified Google Business Profile. No invented reviews, names, stars or counts are ever shown.
 */
export function GoogleReviews() {
  const { reviews: copy } = site;
  const data = useGoogleReviews();
  const place = data?.place ?? null;
  const reviews = data?.reviews ?? [];
  const googleProfileUrl = site.social.profiles.find((profile) => profile.id === 'google')?.url?.trim() || '';
  const hasLiveReviews = Boolean(place && reviews.length > 0);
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
            <p className="lead">{hasLiveReviews ? copy.body : copy.empty.lead}</p>
          </Reveal>
        </div>

        {hasLiveReviews && place ? (
          <>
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
          </>
        ) : (
          <Reveal className="reviews__empty" delay={60}>
            <div className="reviews__empty-main">
              <p className="reviews__status">
                <span className="reviews__status-dot" aria-hidden="true" />
                {copy.empty.status}
              </p>
              <div className="reviews__empty-brand">
                <GoogleMark className="reviews__empty-g" />
                <span>Google Reviews</span>
              </div>
              <h3 className="reviews__empty-title">Real reviews, straight from Google.</h3>
              <p className="reviews__empty-text">{copy.empty.body}</p>
              <p className="reviews__expect-title">{copy.empty.expectTitle}</p>
              <ul className="reviews__expect">
                {copy.empty.expectations.map((item) => (
                  <li key={item}>
                    <Check className="reviews__expect-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a className="btn btn--primary reviews__empty-cta" href="#booking">
                {copy.empty.cta}
                <ArrowRight className="btn__icon" />
              </a>
            </div>

            <aside className="reviews__link-card" aria-label={copy.empty.linkTitle}>
              <div className="reviews__link-top">
                <GoogleMark className="reviews__link-g" />
                <span className="reviews__link-kicker">Google Business Profile</span>
              </div>
              <p className="reviews__link-title">{copy.empty.linkTitle}</p>
              {googleProfileUrl ? (
                <a
                  className="btn btn--outline reviews__link-action"
                  href={googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {copy.empty.linkLabel}
                  <ArrowUpRight className="btn__icon" />
                </a>
              ) : (
                <span className="reviews__link-pending" aria-disabled="true">
                  <span className="reviews__link-dot" aria-hidden="true" />
                  {copy.empty.linkPending}
                </span>
              )}
              <p className="reviews__link-hint">{copy.empty.linkHint}</p>
            </aside>
          </Reveal>
        )}
      </div>
    </section>
  );
}
