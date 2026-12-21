import { site } from '../data/site';
import { useGoogleReviews } from '../hooks/useGoogleReviews';
import { GoogleMark, Stars } from './GoogleBrand';
import { ReviewCard } from './ReviewCard';
import { Reveal } from './Reveal';
import { ArrowRight, ArrowUpRight, Check } from './Icons';

const MAX_VISIBLE_REVIEWS = 5;

/**
 * Genuine Google reviews, loaded from /api/google-reviews (official Google Places API (New)).
 * When the API returns real place data and reviews, the rating summary and up to five review
 * cards render with Google Maps attribution and links. Otherwise the section shows an honest
 * "coming soon" state with the verified Google listing link. No invented reviews, names,
 * stars or counts are ever shown.
 */
export function GoogleReviews() {
  const { reviews: copy, google } = site;
  const data = useGoogleReviews();
  const place = data?.place ?? null;
  const reviews = data?.reviews ?? [];
  const hasLiveReviews = Boolean(place && reviews.length > 0);
  const visible = reviews.slice(0, MAX_VISIBLE_REVIEWS);

  const listingUrl = place?.mapsUrl || google.listingUrl;
  const writeReviewUrl = place?.writeReviewUrl || google.writeReviewUrl;
  const googleProfileUrl = google.listingUrl;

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
                <a className="btn btn--primary" href={listingUrl} target="_blank" rel="noopener noreferrer">
                  {copy.readAll}
                  <ArrowUpRight className="btn__icon" />
                </a>
                <a className="btn btn--outline" href={writeReviewUrl} target="_blank" rel="noopener noreferrer">
                  {copy.writeReview}
                  <ArrowRight className="btn__icon" />
                </a>
              </div>
            </Reveal>

            <ul className="reviews__grid">
              {visible.map((review, i) => (
                <ReviewCard
                  key={`${review.author}-${review.date ?? i}`}
                  review={review}
                  listingUrl={listingUrl}
                  index={i}
                />
              ))}
            </ul>

            <p className="reviews__note">
              <GoogleMark className="reviews__note-g" />
              <span>
                {copy.attribution}
                {place.name ? ` · ${place.name}` : ''}. {copy.orderNote}
              </span>
            </p>

            <p className="reviews__more">
              <a className="reviews__link-secondary" href="/reviews/">
                {copy.pageLink}
                <ArrowRight className="reviews__link-secondary-icon" />
              </a>
            </p>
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
              {writeReviewUrl ? (
                <a
                  className="reviews__link-secondary"
                  href={writeReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {copy.writeReview}
                  <ArrowRight className="reviews__link-secondary-icon" />
                </a>
              ) : null}
              <a className="reviews__link-secondary" href="/reviews/">
                {copy.empty.pageLabel}
                <ArrowRight className="reviews__link-secondary-icon" />
              </a>
              <p className="reviews__link-hint">{copy.empty.linkHint}</p>
            </aside>
          </Reveal>
        )}
      </div>
    </section>
  );
}
