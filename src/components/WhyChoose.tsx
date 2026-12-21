import { site } from '../data/site';
import { imageSrcSet } from '../lib/images';
import { Reveal } from './Reveal';
import { ArrowRight, Award, Car, Clock, Shield, Sparkle } from './Icons';

const reasonIcons = [Car, Sparkle, Shield, Clock, Award];

export function WhyChoose() {
  const { why } = site;

  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <div className="container">
        <div className="why__grid">
          <div className="why__content">
            <Reveal>
              <p className="eyebrow">{why.eyebrow}</p>
              <h2 id="why-title" className="section-title">
                {why.titleLineOne}
                <br />
                <span className="text-silver">{why.titleLineTwo}</span>
              </h2>
              <p className="lead why__lead">{why.body}</p>
            </Reveal>

            <ol className="why__list">
              {why.reasons.map((reason, i) => {
                const Icon = reasonIcons[i % reasonIcons.length];
                return (
                  <Reveal as="li" key={reason.index} className="why__item" delay={i * 80}>
                    <span className="why__index" aria-hidden="true">
                      {reason.index}
                    </span>
                    <div className="why__item-body">
                      <h3 className="why__item-title">{reason.title}</h3>
                      <p className="why__item-text">{reason.text}</p>
                    </div>
                    <span className="why__icon" aria-hidden="true">
                      <Icon />
                    </span>
                  </Reveal>
                );
              })}
            </ol>

            <Reveal delay={120}>
              <a className="link-arrow why__cta" href="#booking">
                Request your detail
                <ArrowRight className="link-arrow__icon" />
              </a>
            </Reveal>
          </div>

          <Reveal className="why__media" delay={140}>
            <img
              src={why.image}
              srcSet={imageSrcSet(why.image, [640, 960])}
              sizes="(max-width: 960px) calc(100vw - 40px), 640px"
              alt={why.imageAlt}
              width={1400}
              height={1050}
              loading="lazy"
              decoding="async"
            />
            <div className="why__badge">
              <span className="why__badge-mark" aria-hidden="true" />
              <span className="why__badge-text">
                <strong>{why.badgeTitle}</strong>
                {why.badgeText}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
