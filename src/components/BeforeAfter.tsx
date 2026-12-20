import { useState, type CSSProperties } from 'react';

interface BeforeAfterProps {
  title: string;
  before: string;
  beforeAlt: string;
  after: string;
  afterAlt: string;
  caption: string;
  className?: string;
}

/**
 * Accessible before/after comparison. Drag the handle, or focus the slider and use arrow keys.
 */
export function BeforeAfter({ title, before, beforeAlt, after, afterAlt, caption, className = '' }: BeforeAfterProps) {
  const [position, setPosition] = useState(52);

  return (
    <figure className={`ba ${className}`.trim()} style={{ '--pos': `${position}%` } as CSSProperties}>
      <div className="ba__stage">
        <img className="ba__img ba__img--after" src={after} alt={afterAlt} width={1100} height={1375} loading="lazy" decoding="async" />
        <div className="ba__before-layer">
          <img className="ba__img" src={before} alt={beforeAlt} width={1400} height={1050} loading="lazy" decoding="async" />
        </div>

        <span className="ba__label ba__label--before" aria-hidden="true">
          Polishing
        </span>
        <span className="ba__label ba__label--after" aria-hidden="true">
          Finished gloss
        </span>

        <div className="ba__handle" aria-hidden="true">
          <span className="ba__handle-line" />
          <span className="ba__handle-grip">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6L4 12l5 6" />
              <path d="M15 6l5 6-5 6" />
            </svg>
          </span>
        </div>

        <input
          className="ba__range"
          type="range"
          min={0}
          max={100}
          step={1}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`${title}: drag to compare the polishing stage with the finished gloss`}
          aria-valuetext={`${position}% polishing stage, ${100 - position}% finished gloss`}
        />
      </div>
      <figcaption className="ba__caption">
        <span className="ba__caption-title">{title}</span>
        <span className="ba__caption-note">{caption}</span>
      </figcaption>
    </figure>
  );
}
