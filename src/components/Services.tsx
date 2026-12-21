import { useRef, useState } from 'react';
import { site, type Service } from '../data/site';
import { Reveal } from './Reveal';
import { ArrowRight, Check, Close, Info } from './Icons';
import { useModal } from '../hooks/useModal';
import { imageSrcSet } from '../lib/images';

interface ServicesProps {
  onBook: (serviceName: string) => void;
}

function PriceTag({ service, className = '' }: { service: Service; className?: string }) {
  return (
    <span className={`price-tag ${className}`.trim()}>
      <span className="price-tag__label">Starting price</span>
      <span className="price-tag__value">{service.priceFrom ? `From ${service.priceFrom}` : 'Pricing on request'}</span>
    </span>
  );
}

function ServiceDialog({
  service,
  onClose,
  onBook,
}: {
  service: Service;
  onClose: () => void;
  onBook: (serviceName: string) => void;
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useModal(true, panelRef, onClose, closeRef);

  const titleId = `service-dialog-title-${service.id}`;
  const total = String(site.services.length).padStart(2, '0');

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <div className="modal__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="modal__panel service-dialog" ref={panelRef} tabIndex={-1}>
        <button
          ref={closeRef}
          type="button"
          className="modal__close"
          onClick={onClose}
          aria-label={`Close ${service.name} details`}
        >
          <Close />
        </button>

        <div className="service-dialog__media">
          <img src={service.image} alt={service.imageAlt} width={1200} height={900} decoding="async" />
          <span className="service-dialog__index" aria-hidden="true">
            {service.index}
          </span>
        </div>

        <div className="service-dialog__body">
          <p className="eyebrow">
            Service {service.index} / {total}
          </p>
          <h3 id={titleId} className="service-dialog__title">
            {service.name}
          </h3>
          <p className="service-dialog__lead">{service.longDescription}</p>

          <p className="service-dialog__best">
            <span>Best for</span>
            {service.bestFor}
          </p>

          <h4 className="service-dialog__sub">What&rsquo;s included</h4>
          <ul className="check-list">
            {service.includes.map((line) => (
              <li key={line}>
                <Check className="check-list__icon" />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <h4 className="service-dialog__sub">Customer benefits</h4>
          <ul className="service-dialog__benefits">
            {service.benefits.map((line) => (
              <li key={line}>
                <Check className="service-dialog__benefit-icon" />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          {service.note ? (
            <p className="service-dialog__note">
              <Info className="service-dialog__note-icon" />
              <span>{service.note}</span>
            </p>
          ) : null}

          <div className="service-dialog__footer">
            <PriceTag service={service} />
            <button type="button" className="btn btn--primary" onClick={() => onBook(service.name)}>
              Book This Service
              <ArrowRight className="btn__icon" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Services({ onBook }: ServicesProps) {
  const { services, servicesCopy } = site;
  const [activeService, setActiveService] = useState<Service | null>(null);

  // Layout positions: the first two services are large alternating rows, the third is the
  // full-width feature, and any remaining services are tall cards. Works with any list length.
  const total = String(services.length).padStart(2, '0');
  const rows = services.slice(0, 2);
  const feature = services[2];
  const cards = services.slice(3);

  const handleBook = (serviceName: string) => {
    setActiveService(null);
    onBook(serviceName);
  };

  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="services__head">
          <Reveal className="services__headline">
            <p className="eyebrow">{servicesCopy.eyebrow}</p>
            <h2 id="services-title" className="section-title">
              {servicesCopy.titleLineOne}
              <br />
              <span className="text-silver">{servicesCopy.titleLineTwo}</span>
            </h2>
          </Reveal>
          <Reveal delay={140} className="services__intro">
            <p className="lead">{servicesCopy.intro}</p>
            <p className="services__hint">
              <span aria-hidden="true">{servicesCopy.hintLead}</span> {servicesCopy.hint}
            </p>
          </Reveal>
        </div>

        {/* 01 + 02 — large alternating editorial rows */}
        {rows.map((service, i) => (
          <article key={service.id} className={`service-row${i % 2 === 1 ? ' service-row--reverse' : ''}`}>
            <Reveal className="service-row__media">
              <img
                src={service.image}
                srcSet={imageSrcSet(service.image, [640, 960, 1280])}
                sizes="(max-width: 960px) calc(100vw - 40px), 700px"
                alt={service.imageAlt}
                width={1600}
                height={1067}
                loading="lazy"
                decoding="async"
              />
              <span className="service-row__index" aria-hidden="true">
                {service.index}
              </span>
            </Reveal>
            <Reveal className="service-row__content" delay={120}>
              <p className="service-row__kicker">
                <span>{service.index}</span>
                <span className="service-row__kicker-line" aria-hidden="true" />
                <span>/{total}</span>
              </p>
              <h3 className="service-row__title">{service.name}</h3>
              <p className="service-row__text">{service.description}</p>
              <p className="service-row__best">
                <span>Best for</span>
                {service.bestFor}
              </p>
              <ul className="service-row__points">
                {service.includes.slice(0, 3).map((point) => (
                  <li key={point}>
                    <Check className="service-row__check" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="service-row__footer">
                <button type="button" className="link-arrow" onClick={() => setActiveService(service)}>
                  Learn More
                  <ArrowRight className="link-arrow__icon" />
                </button>
                <PriceTag service={service} className="price-tag--inline" />
              </div>
            </Reveal>
          </article>
        ))}

        {/* 03 — full-width cinematic feature */}
        {feature ? (
        <Reveal as="article" className="service-feature">
          <img
            className="service-feature__bg"
            src={feature.image}
            srcSet={imageSrcSet(feature.image, [640, 960, 1280])}
            sizes="(max-width: 1320px) 100vw, 1320px"
            alt={feature.imageAlt}
            width={2000}
            height={1125}
            loading="lazy"
            decoding="async"
          />
          <div className="service-feature__overlay" aria-hidden="true" />
          <div className="service-feature__content">
            <p className="service-row__kicker">
              <span>{feature.index}</span>
              <span className="service-row__kicker-line" aria-hidden="true" />
              <span>/{total}</span>
            </p>
            <h3 className="service-feature__title">{feature.name}</h3>
            <p className="service-feature__text">{feature.description}</p>
            <ul className="service-feature__benefits">
              {feature.benefits.slice(0, 2).map((benefit) => (
                <li key={benefit}>
                  <Check className="service-feature__check" />
                  {benefit}
                </li>
              ))}
            </ul>
            <p className="service-feature__best">
              <span>Best for</span>
              {feature.bestFor}
            </p>
            <div className="service-feature__actions">
              <button type="button" className="btn btn--primary" onClick={() => setActiveService(feature)}>
                Learn More
                <ArrowRight className="btn__icon" />
              </button>
              <PriceTag service={feature} className="price-tag--light" />
            </div>
          </div>
          <span className="service-feature__numeral" aria-hidden="true">
            {feature.index}
          </span>
        </Reveal>
        ) : null}

        {/* Remaining services — tall image cards */}
        <div className="service-cards">
          {cards.map((service, i) => (
            <Reveal as="article" key={service.id} className="service-card" delay={i * 110}>
              <div className="service-card__media">
                <img
                  src={service.image}
                  srcSet={imageSrcSet(service.image, [480, 800])}
                  sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 960px) 45vw, 420px"
                  alt={service.imageAlt}
                  width={1200}
                  height={1500}
                  loading="lazy"
                  decoding="async"
                />
                <span className="service-card__index" aria-hidden="true">
                  {service.index}
                </span>
              </div>
              <h3 className="service-card__title">{service.name}</h3>
              <p className="service-card__text">{service.description}</p>
              <ul className="service-card__benefits">
                {service.benefits.slice(0, 2).map((benefit) => (
                  <li key={benefit}>
                    <Check className="service-card__check" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <p className="service-card__best">
                <span>Best for</span>
                {service.bestFor}
              </p>
              <div className="service-card__footer">
                <button type="button" className="link-arrow" onClick={() => setActiveService(service)}>
                  Learn More
                  <ArrowRight className="link-arrow__icon" />
                </button>
                <PriceTag service={service} className="price-tag--inline" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {activeService ? (
        <ServiceDialog service={activeService} onClose={() => setActiveService(null)} onBook={handleBook} />
      ) : null}
    </section>
  );
}
