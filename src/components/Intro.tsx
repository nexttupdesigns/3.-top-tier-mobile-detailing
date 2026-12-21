import { site } from '../data/site';
import { Reveal } from './Reveal';
import { Car, Clock, Shield, Sparkle } from './Icons';

const valueIcons = [Sparkle, Car, Shield, Clock];

export function Intro() {
  const { intro, values } = site;

  return (
    <section className="section intro" id="intro" aria-labelledby="intro-title">
      <div className="intro__glow" aria-hidden="true" />
      <div className="container">
        <div className="intro__head">
          <Reveal>
            <p className="eyebrow">{intro.eyebrow}</p>
            <h2 id="intro-title" className="section-title">
              {intro.titleLineOne}
              <br />
              <span className="text-silver">{intro.titleLineTwo}</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="lead">{intro.body}</p>
          </Reveal>
        </div>

        <ul className="values">
          {values.map((value, i) => {
            const Icon = valueIcons[i % valueIcons.length];
            return (
              <Reveal as="li" key={value.index} className="value" delay={i * 90}>
                <div className="value__top">
                  <span className="value__index">{value.index}</span>
                  <span className="value__icon-box">
                    <Icon className="value__icon" />
                  </span>
                </div>
                <h3 className="value__title">{value.title}</h3>
                <p className="value__text">{value.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
