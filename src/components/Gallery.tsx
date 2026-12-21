import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { site, type GalleryItem } from '../data/site';
import { Reveal } from './Reveal';
import { useModal } from '../hooks/useModal';
import { imageSrcSet } from '../lib/images';
import { ChevronLeft, ChevronRight, Close, Expand } from './Icons';

const categoryLabels: Record<GalleryItem['category'], string> = {
  exterior: 'Exterior',
  interior: 'Interior',
  details: 'Details',
};

function Lightbox({
  photos,
  index,
  onClose,
  onStep,
}: {
  photos: GalleryItem[];
  index: number;
  onClose: () => void;
  onStep: (direction: -1 | 1) => void;
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useModal(true, panelRef, onClose, closeRef);

  const photo = photos[index];
  const total = photos.length;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') onStep(1);
      if (event.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onStep]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Image viewer: ${photo.title}`}>
      <div className="lightbox__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="lightbox__panel" ref={panelRef} tabIndex={-1}>
        <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label="Close image viewer">
          <Close />
        </button>

        <figure className="lightbox__figure">
          <img key={photo.id} className="lightbox__img" src={photo.image} alt={photo.alt} decoding="async" />
          <figcaption className="lightbox__caption">
            <span className="lightbox__category">{categoryLabels[photo.category]}</span>
            <span className="lightbox__title">{photo.title}</span>
          </figcaption>
        </figure>

        <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => onStep(-1)} aria-label="Previous image">
          <ChevronLeft />
        </button>
        <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => onStep(1)} aria-label="Next image">
          <ChevronRight />
        </button>

        <p className="lightbox__counter" aria-live="polite">
          {String(index + 1).padStart(2, '0')} <span aria-hidden="true">/</span> {String(total).padStart(2, '0')}
        </p>
      </div>
    </div>
  );
}

export function Gallery() {
  const { work } = site;
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const photos = useMemo(() => work.items.filter((item) => filter === 'all' || item.category === filter), [filter, work.items]);

  const stepLightbox = (direction: -1 | 1) => {
    setLightboxIndex((current) => {
      if (current === null || photos.length === 0) return current;
      return (current + direction + photos.length) % photos.length;
    });
  };

  return (
    <section className="section gallery" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="gallery__head">
          <Reveal>
            <p className="eyebrow">{work.eyebrow}</p>
            <h2 id="work-title" className="section-title">
              {work.titleLineOne}
              <br />
              <span className="text-silver">{work.titleLineTwo}</span>
            </h2>
          </Reveal>
          <Reveal delay={140} className="gallery__head-aside">
            <p className="lead">{work.body}</p>
          </Reveal>
        </div>

        <Reveal className="gallery__filters" delay={60}>
          <div className="gallery__toolbar">
            <div className="filter-bar" role="group" aria-label="Filter gallery by category">
              {work.filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`filter-chip${filter === item.id ? ' is-active' : ''}`}
                  aria-pressed={filter === item.id}
                  onClick={() => {
                    setFilter(item.id);
                    setLightboxIndex(null);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="gallery__count" aria-live="polite">
              <span className="gallery__count-num">
                {String(photos.length).padStart(2, '0')} {photos.length === 1 ? 'photo' : 'photos'}
              </span>
              <span className="gallery__count-sep" aria-hidden="true" />
              {work.viewerHint}
            </p>
          </div>
        </Reveal>

        <div className="gallery__body" key={filter}>
          <div className="gallery__grid">
            {photos.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className={`gallery__item${i === 0 && filter === 'all' ? ' gallery__item--featured' : ''}`}
                onClick={() => setLightboxIndex(i)}
                aria-label={`Open image in viewer: ${item.title}`}
                style={
                  {
                    aspectRatio: `${item.width} / ${item.height}`,
                    '--enter-delay': `${Math.min(i, 8) * 45}ms`,
                  } as CSSProperties
                }
              >
                <img
                  className="gallery__img"
                  src={item.image}
                  srcSet={imageSrcSet(item.image, [480, 960])}
                  sizes="(max-width: 960px) 48vw, 440px"
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gallery__scrim" aria-hidden="true" />
                {i === 0 && filter === 'all' ? (
                  <span className="gallery__tag">
                    <span className="gallery__tag-dot" aria-hidden="true" />
                    {work.featuredLabel}
                  </span>
                ) : null}
                <span className="gallery__caption">
                  <span className="gallery__category">{categoryLabels[item.category]}</span>
                  <span className="gallery__title">{item.title}</span>
                </span>
                <span className="gallery__expand" aria-hidden="true">
                  <Expand />
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="gallery__disclaimer">
          <span className="gallery__disclaimer-mark" aria-hidden="true" />
          {work.disclaimer}
        </p>
      </div>

      {lightboxIndex !== null && photos[lightboxIndex] ? (
        <Lightbox
          photos={photos}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onStep={stepLightbox}
        />
      ) : null}
    </section>
  );
}
