import { site } from '../data/site';
import { Reveal } from './Reveal';
import { ArrowRight, MapPin } from './Icons';

function AreaMap() {
  const areas = site.serviceArea.areas;
  const primary = areas.find((area) => area.primary) ?? areas[0];

  return (
    <svg
      className="area-map"
      viewBox="0 0 600 520"
      role="img"
      aria-label="Stylised service area map centred on Temecula, California, showing Murrieta, Menifee, Lake Elsinore, Wildomar, Canyon Lake and Perris."
    >
      <defs>
        <pattern id="area-grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M50 0H0V50" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
        </pattern>
        <radialGradient id="area-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1677FF" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#1677FF" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#1677FF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="area-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B0D10" stopOpacity="0" />
          <stop offset="100%" stopColor="#0B0D10" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      <rect width="600" height="520" fill="#0B0D10" />
      <rect width="600" height="520" fill="url(#area-grid)" />

      {/* Terrain suggestion: soft ridgelines */}
      <g fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="1.2">
        <path d="M-20 120 C80 70, 150 140, 250 96 S430 40, 620 96" />
        <path d="M-20 150 C90 104, 160 172, 270 128 S450 76, 620 132" />
        <path d="M-20 410 C110 372, 190 436, 310 400 S500 352, 620 402" />
        <path d="M-20 448 C120 410, 210 474, 330 438 S520 392, 620 442" />
      </g>

      {/* Stylised highways */}
      <g fill="none" strokeLinecap="round">
        <path d="M462 536 C446 470, 432 430, 420 392 C396 322, 348 300, 352 236 C356 178, 372 120, 366 54 L362 -10" stroke="rgba(255,255,255,0.2)" strokeWidth="2.4" />
        <path d="M462 536 C446 470, 432 430, 420 392 C396 322, 348 300, 352 236 C356 178, 372 120, 366 54 L362 -10" stroke="rgba(22,119,255,0.35)" strokeWidth="1" strokeDasharray="5 9" />
        <path d="M92 -10 C118 70, 168 110, 176 176 C186 250, 150 300, 196 344 C244 390, 320 404, 428 396" stroke="rgba(255,255,255,0.13)" strokeWidth="2" />
      </g>
      <text className="area-map__road" x="372" y="300" transform="rotate(-64 372 300)" textAnchor="middle">
        I-15
      </text>
      <text className="area-map__road" x="134" y="250" transform="rotate(84 134 250)" textAnchor="middle">
        I-215
      </text>

      {/* Service radius rings centred on Temecula */}
      <g fill="none" stroke="#1677FF">
        <circle cx={primary.x} cy={primary.y} r="64" strokeOpacity="0.38" strokeWidth="1" />
        <circle cx={primary.x} cy={primary.y} r="124" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 7" />
        <circle cx={primary.x} cy={primary.y} r="190" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="3 7" />
        <circle cx={primary.x} cy={primary.y} r="256" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="3 7" />
      </g>
      <circle cx={primary.x} cy={primary.y} r="256" fill="url(#area-glow)" opacity="0.55" />

      {/* Other communities */}
      {areas
        .filter((area) => !area.primary)
        .map((area) => (
          <g key={area.name}>
            <circle cx={area.x} cy={area.y} r="10" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <circle cx={area.x} cy={area.y} r="4" fill="#E7EAEF" />
            <text
              className="area-map__label"
              x={area.x + (area.labelDx ?? 0)}
              y={area.y + (area.labelDy ?? 0)}
              textAnchor={area.anchor ?? 'start'}
            >
              {area.name}
            </text>
          </g>
        ))}

      {/* Temecula — home base */}
      <g>
        <circle cx={primary.x} cy={primary.y} r="26" fill="none" stroke="#1677FF" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx={primary.x} cy={primary.y} r="15" fill="#1677FF" fillOpacity="0.22" stroke="#1677FF" strokeWidth="1.2" />
        <circle cx={primary.x} cy={primary.y} r="6.5" fill="#1677FF" />
        <circle cx={primary.x} cy={primary.y} r="2.4" fill="#FFFFFF" />
        <text
          className="area-map__label area-map__label--primary"
          x={primary.x + (primary.labelDx ?? 0)}
          y={primary.y + (primary.labelDy ?? 0)}
          textAnchor={primary.anchor ?? 'middle'}
        >
          {primary.name}
        </text>
      </g>

      {/* Map legend */}
      <g transform="translate(28 28)">
        <rect x="0" y="0" width="10" height="10" fill="#1677FF" />
        <text className="area-map__legend" x="20" y="9.5">
          MOBILE SERVICE AREA
        </text>
        <text className="area-map__legend area-map__legend--dim" x="20" y="28">
          SOUTHWEST RIVERSIDE COUNTY
        </text>
      </g>

      <rect y="430" width="600" height="90" fill="url(#area-fade)" />
    </svg>
  );
}

export function ServiceArea() {
  const { serviceArea } = site;

  return (
    <section className="section area" id="service-area" aria-labelledby="area-title">
      <div className="container">
        <div className="area__grid">
          <div className="area__content">
            <Reveal>
              <p className="eyebrow">{serviceArea.eyebrow}</p>
              <h2 id="area-title" className="section-title">
                {serviceArea.titleLineOne}
                <br />
                <span className="text-silver">{serviceArea.titleLineTwo}</span>
              </h2>
              <p className="lead area__lead">{serviceArea.body}</p>
            </Reveal>

            <Reveal delay={120}>
              <ul className="area__list" aria-label="Communities served">
                {serviceArea.areas.map((area) => (
                  <li key={area.name} className={`area__pill${area.primary ? ' area__pill--primary' : ''}`}>
                    <MapPin className="area__pill-icon" />
                    {area.name}
                    {area.primary ? <span className="area__pill-tag">Home base</span> : null}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={180} className="area__note">
              <p className="area__note-title">{serviceArea.surrounding}</p>
              <p>{serviceArea.availability}</p>
            </Reveal>

            <Reveal as="ol" delay={200} className="area__steps" aria-label="How we confirm your service address">
              {serviceArea.steps.map((step, i) => (
                <li key={step.title} className="area__step">
                  <span className="area__step-index" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="area__step-body">
                    <span className="area__step-title">{step.title}</span>
                    <span className="area__step-text">{step.text}</span>
                  </span>
                </li>
              ))}
            </Reveal>

            <Reveal delay={240}>
              <a className="btn btn--primary" href="#booking">
                Check Availability For Your Address
                <ArrowRight className="btn__icon" />
              </a>
            </Reveal>
          </div>

          <Reveal className="area__map-wrap" delay={140}>
            <AreaMap />
            <p className="area__map-note">Schematic map for illustration — not to scale.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
