import { useState } from 'react';
import { site } from '../data/site';
import { useGoogleReviews, type GoogleReview } from '../hooks/useGoogleReviews';
import { Footer } from './Footer';
import { Header } from './Header';
import { GoogleMark, Stars } from './GoogleBrand';
import { ReviewCard } from './ReviewCard';
import { Reveal } from './Reveal';
import { ArrowRight, ArrowUpRight, Phone } from './Icons';

const MAX_VISIBLE_REVIEWS = 5;

/** Official Google Maps embed for the Top Tier Mobile Detail listing (code supplied by the business owner). */
const GOOGLE_MAPS_EMBED =
  'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d53204.906381700224!2d-117.2193165!3d33.5454082!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xad6fb05af07bc21f%3A0x54ef11ef2ee75a2e!2sTop%20Tier%20Mobile%20Detail!5e0!3m2!1sen!2sus!4v1797829558350!5m2!1sen!2sus';

function ratingOf(review: GoogleReview): number {
  return Math.max(1, Math.min(5, Math.round(review.rating)));
}

function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

/**
 * Dedicated /reviews/ page.
 * It always shows the official Google Maps listing embed with clear buttons to read every review
 * on Google Maps and to leave a review. When /api/google-reviews returns real data, it also shows
 * the Google rating summary, a feed of genuine reviews and a filter by star rating. It never
 * shows sample reviews, invented stars or an invented count.
 */
export function ReviewsPage() {
  const { reviews: copy, google, contact } = site;
  const page = copy.page;
  const data = useGoogleReviews();
  const place = data?.place ?? null;
  const allReviews = data?.reviews ?? [];
  const visible = allReviews.slice(0, MAX_VISIBLE_REVIEWS);
  const hasLiveReviews = Boolean(place && visible.length > 0);

  const [ratingFilter, setRatingFilter] = useState<number | null>(null);

  const counts = new Map<number, number>();
  for (const review of visible) {
    const value = ratingOf(review);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  const ratingCounts = [5, 4, 3, 2, 1]
    .filter((value) => counts.has(value))
    .map((value) => ({ rating: value, count: counts.get(value) ?? 0 }));
  const activeFilter =
    ratingFilter !== null && ratingCounts.some((entry) => entry.rating === ratingFilter) ? ratingFilter : null;
  const shown = activeFilter === null ? visible : visible.filter((review) => ratingOf(review) === activeFilter);

  const listingUrl = place?.mapsUrl || google.listingUrl;
  const writeReviewUrl = place?.writeReviewUrl || google.writeReviewUrl;
  const listingName = place?.name || google.listingName;

  return (
    <div className="reviews-page">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header page="reviews" />

      <main id="main" className="reviews-page__main">
        {/* Page header: breadcrumb, headline, local lead, primary actions and the Google card. */}
        <section className="reviews-hero" aria-labelledby="reviews-page-title">
          <div className="reviews-hero__glow" aria-hidden="true" />
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <a href="/">Home</a>
                </li>
                <li aria-current="page">Google Reviews</li>
              </ol>
            </nav>

            <div className="reviews-hero__grid">
              <Reveal>
                <p className="eyebrow">{page.eyebrow}</p>
                <h1 id="reviews-page-title" className="section-title reviews-hero__title">
                  {page.titleLineOne}
                  <br />
                  <span className="text-silver">{page.titleLineTwo}</span>
                </h1>
                <p className="lead reviews-hero__lead">{page.lead}</p>
                <div className="reviews-hero__actions">
                  <a className="btn btn--primary" href={listingUrl} target="_blank" rel="noopener noreferrer">
                    {copy.readReviews}
                    <ArrowUpRight className="btn__icon" />
                  </a>
                  <a className="btn btn--outline" href={writeReviewUrl} target="_blank" rel="noopener noreferrer">
                    {copy.writeReview}
                    <ArrowRight className="btn__icon" />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={140} className="reviews-hero__panel">
                {hasLiveReviews && place ? (
                  <>
                    <div className="reviews-hero__score">
                      {place.rating !== null ? (
                        <span className="reviews-hero__rating">{place.rating.toFixed(1)}</span>
                      ) : null}
                      <div className="reviews-hero__score-body">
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
                    <p className="reviews-hero__panel-note">
                      <GoogleMark className="reviews__note-g" />
                      <span>
                        {copy.attribution}
                        {place.name ? ` · ${place.name}` : ''}
                      </span>
                    </p>
                  </>
                ) : (
                  <>
                    <div className="reviews-hero__profile">
                      <GoogleMark className="reviews-hero__g" />
                      <div>
                        <p className="reviews-hero__profile-kicker">{page.profileKicker}</p>
                        <p className="reviews-hero__profile-name">{listingName}</p>
                        <p className="reviews-hero__profile-meta">{page.profileMeta}</p>
                      </div>
                    </div>
                    <p className="reviews__status reviews-hero__status">
                      <span className="reviews__status-dot" aria-hidden="true" />
                      {page.listingStatus}
                    </p>
                    <p className="reviews-hero__panel-note">{page.listingNote}</p>
                  </>
                )}
              </Reveal>
            </div>
          </div>
        </section>

        {/* Official Google Maps listing: framed embed + clear review buttons (always shown). */}
        <section className="section reviews-map" aria-labelledby="reviews-map-title">
          <div className="container">
            <Reveal className="reviews-map__panel">
              <div className="reviews-map__head">
                <div className="reviews-map__intro">
                  <p className="eyebrow">{page.map.eyebrow}</p>
                  <h2 id="reviews-map-title" className="reviews-browser__title reviews-map__title">
                    {page.map.titleLineOne}
                    <br />
                    <span className="text-silver">{page.map.titleLineTwo}</span>
                  </h2>
                  <p className="reviews-map__lead">{page.map.lead}</p>
                </div>
                <div className="reviews-map__actions">
                  <a className="btn btn--primary btn--lg" href={listingUrl} target="_blank" rel="noopener noreferrer">
                    {copy.readReviews}
                    <ArrowUpRight className="btn__icon" />
                  </a>
                  <a className="btn btn--outline btn--lg" href={writeReviewUrl} target="_blank" rel="noopener noreferrer">
                    {copy.writeReview}
                    <ArrowRight className="btn__icon" />
                  </a>
                </div>
              </div>

              <div className="reviews-map__frame">
                <iframe
                  title={`Google Maps listing for ${listingName}`}
                  src={GOOGLE_MAPS_EMBED}
                  width="600"
                  height="450"
                  style={{ border: '0' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <div className="reviews-map__foot">
                <div className="reviews-map__identity">
                  <GoogleMark className="reviews-map__g" />
                  <div>
                    <p className="reviews-map__kicker">{page.profileKicker}</p>
                    <p className="reviews-map__name">{listingName}</p>
                    <p className="reviews-map__meta">{page.profileMeta}</p>
                  </div>
                </div>
                <p className="reviews-map__note">{page.map.note}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {hasLiveReviews && place ? (
          /* Live review browser (only when the Places API returns real data): profile sidebar + feed. */
          <section className="section reviews-browser" aria-labelledby="reviews-feed-title">
            <div className="container">
              <div className="reviews-browser__layout">
                <aside className="reviews-browser__aside">
                  <div className="reviews-profile">
                    <div className="reviews-profile__top">
                      <GoogleMark className="reviews-profile__g" />
                      <span className="reviews-profile__kicker">{page.profileKicker}</span>
                    </div>
                    <h2 className="reviews-profile__name">{listingName}</h2>
                    <p className="reviews-profile__meta">{page.profileMeta}</p>
                    <dl className="reviews-profile__stats">
                      <div>
                        <dt>Rating</dt>
                        <dd>{place.rating !== null ? `${place.rating.toFixed(1)} / 5` : 'Not rated'}</dd>
                      </div>
                      <div>
                        <dt>Google reviews</dt>
                        <dd>{place.total}</dd>
                      </div>
                    </dl>
                    <a
                      className="btn btn--outline btn--sm reviews-profile__btn"
                      href={listingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {copy.readAll}
                      <ArrowUpRight className="btn__icon" />
                    </a>
                    <p className="reviews-profile__note">
                      <GoogleMark className="reviews-profile__note-g" />
                      <span>
                        {copy.attribution}. {copy.orderNote}
                      </span>
                    </p>
                  </div>

                  <div className="reviews-aside-cta">
                    <p className="reviews-aside-cta__title">Detailed by Top Tier?</p>
                    <p className="reviews-aside-cta__text">
                      Share your experience on Google. It helps other drivers choose with confidence.
                    </p>
                    <a
                      className="btn btn--primary btn--sm"
                      href={writeReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {copy.writeReview}
                      <ArrowRight className="btn__icon" />
                    </a>
                  </div>
                </aside>

                <div className="reviews-browser__main">
                  <div className="reviews-browser__head">
                    <div>
                      <p className="eyebrow">{page.feedEyebrow}</p>
                      <h2 id="reviews-feed-title" className="reviews-browser__title">
                        {page.feedTitle}
                      </h2>
                    </div>
                    <p className="reviews-browser__showing" aria-live="polite">
                      {activeFilter === null
                        ? fillTemplate(page.showingAll, { count: String(visible.length) })
                        : fillTemplate(page.showingFiltered, {
                            shown: String(shown.length),
                            total: String(visible.length),
                          })}
                    </p>
                  </div>

                  {ratingCounts.length > 1 ? (
                    <div className="reviews-filter">
                      <div className="filter-bar reviews-filter__bar" role="group" aria-label={page.filterLabel}>
                        <button
                          type="button"
                          className={`filter-chip${activeFilter === null ? ' is-active' : ''}`}
                          aria-pressed={activeFilter === null}
                          onClick={() => setRatingFilter(null)}
                        >
                          {page.allLabel} <span className="filter-chip__count">{visible.length}</span>
                        </button>
                        {ratingCounts.map((entry) => (
                          <button
                            key={entry.rating}
                            type="button"
                            className={`filter-chip${activeFilter === entry.rating ? ' is-active' : ''}`}
                            aria-pressed={activeFilter === entry.rating}
                            onClick={() => setRatingFilter(entry.rating)}
                          >
                            {entry.rating} star{entry.rating === 1 ? '' : 's'}{' '}
                            <span className="filter-chip__count">{entry.count}</span>
                          </button>
                        ))}
                      </div>
                      <p className="reviews-filter__note">{page.loadedNote}</p>
                    </div>
                  ) : null}

                  <ol className="review-feed">
                    {shown.map((review, i) => (
                      <ReviewCard
                        key={`${review.author}-${review.date ?? i}`}
                        review={review}
                        listingUrl={listingUrl}
                        index={i}
                        feed
                      />
                    ))}
                  </ol>

                  <div className="reviews-browser__foot">
                    <div className="reviews-browser__foot-text">
                      <p className="reviews-browser__foot-title">{page.feedNoteTitle}</p>
                      <p>{page.feedNote}</p>
                    </div>
                    <div className="reviews-browser__foot-actions">
                      <a
                        className="btn btn--primary"
                        href={listingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {page.readAllGoogle}
                        <ArrowUpRight className="btn__icon" />
                      </a>
                      <a
                        className="btn btn--outline"
                        href={writeReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {copy.writeReview}
                        <ArrowRight className="btn__icon" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {/* Closing call to action, always available on this page. */}
        <section className="reviews-cta" aria-labelledby="reviews-cta-title">
          <div className="container">
            <Reveal className="reviews-cta__panel">
              <div className="reviews-cta__text">
                <p className="eyebrow">{page.cta.eyebrow}</p>
                <h2 id="reviews-cta-title" className="reviews-cta__title">
                  {page.cta.title}
                </h2>
                <p className="reviews-cta__body">{page.cta.body}</p>
              </div>
              <div className="reviews-cta__actions">
                <a className="btn btn--primary btn--lg" href="/#booking">
                  {page.cta.book}
                  <ArrowRight className="btn__icon" />
                </a>
                {contact.phone ? (
                  <a className="btn btn--outline btn--lg" href={`tel:${contact.phone}`}>
                    <Phone className="btn__icon" />
                    {page.cta.call} {contact.phoneDisplay || contact.phone}
                  </a>
                ) : null}
                <a className="link-arrow reviews-cta__link" href="/#services">
                  {page.cta.services}
                  <ArrowRight className="link-arrow__icon" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer page="reviews" />
    </div>
  );
}
