import { site } from '../data/site';
import { imageSrcSet } from '../lib/images';
import { Reveal } from './Reveal';
import { ArrowRight, Check, MapPin } from './Icons';

export function About() {
  const { about } = site;

  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          <Reveal className="about__media">
            <div className="about__frame">
              <img
                src={about.image}
                srcSet={imageSrcSet(about.image, [640, 960])}
                sizes="(max-width: 960px) calc(100vw - 40px), 640px"
                alt={about.imageAlt}
                width={1600}
                height={1200}
                loading="lazy"
                decoding="async"
              />
              <span className="about__tag">
                <MapPin className="about__tag-icon" />
                {about.tag}
              </span>
            </div>
            <p className="about__caption">
              <span className="about__caption-mark" aria-hidden="true" />
              {about.imageCaption}
            </p>
          </Reveal>

          <div className="about__content">
            <Reveal>
              <p className="eyebrow">{about.eyebrow}</p>
              <h2 id="about-title" className="section-title">
                {about.titleLineOne}
                <br />
                <span className="text-silver">{about.titleLineTwo}</span>
              </h2>
            </Reveal>

            <Reveal delay={120} className="about__text">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={150} className="about__expect">
              <p className="about__expect-title">What you can expect</p>
              <ul>
                {about.expectations.map((item) => (
                  <li key={item}>
                    <Check className="about__expect-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={180} className="about__quote">
              {about.ownerNote ? (
                <blockquote>{about.ownerNote}</blockquote>
              ) : (
                <p className="about__standard">
                  <span aria-hidden="true">“</span>
                  {about.quote}
                  <span aria-hidden="true">”</span>
                </p>
              )}
            </Reveal>

            <Reveal delay={220} className="about__actions">
              <a className="btn btn--primary" href="#booking">
                Book Your Detail
                <ArrowRight className="btn__icon" />
              </a>
              <span className="about__location">
                <MapPin className="about__location-icon" />
                {site.city}, {site.state}
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
