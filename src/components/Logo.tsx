interface LogoProps {
  className?: string;
}

/**
 * Header brand lockup recreated from the owner's logo on a transparent background:
 * a blue sports sedan beside the flowing "Top Tier" script and the "MOBILE DETAILING" subtitle.
 * It is vector artwork (SVG), so it stays sharp at every header size.
 */
export function Logo({ className = '' }: LogoProps) {
  return (
    <img
      className={`logo ${className}`.trim()}
      src="/media/brand/logo-top-tier.svg"
      alt="Top Tier Mobile Detailing"
      width={286}
      height={85}
      decoding="async"
    />
  );
}
