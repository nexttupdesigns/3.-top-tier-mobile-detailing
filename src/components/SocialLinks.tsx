import type { ComponentType, SVGProps } from 'react';
import { site } from '../data/site';
import { useGoogleReviews } from '../hooks/useGoogleReviews';
import { GoogleMark } from './GoogleBrand';
import { Facebook, Instagram, TikTok, YouTube } from './Icons';

export type SocialProfileId = 'instagram' | 'facebook' | 'tiktok' | 'google' | 'youtube';

export interface ResolvedSocialProfile {
  id: SocialProfileId;
  label: string;
  url: string;
}

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

/** Google's mark keeps its brand colours; the other icons use the site's stroke style. */
function GoogleIcon({ className }: SVGProps<SVGSVGElement>) {
  return <GoogleMark className={className} />;
}

export const SOCIAL_ICONS: Record<SocialProfileId, IconComponent> = {
  instagram: Instagram,
  facebook: Facebook,
  tiktok: TikTok,
  google: GoogleIcon,
  youtube: YouTube,
};

/**
 * Social profiles with confirmed URLs only. The Google Business Profile link comes from the
 * verified Places API response when available (or from site.social.profiles as a manual override).
 * Profiles without a confirmed URL stay out of every link and icon.
 */
export function useSocialProfiles(): ResolvedSocialProfile[] {
  const verifiedGoogleUrl = useGoogleReviews()?.place?.mapsUrl ?? '';
  return site.social.profiles.map((profile) => ({
    id: profile.id,
    label: profile.label,
    url: profile.url || (profile.id === 'google' ? verifiedGoogleUrl : ''),
  }));
}

interface SocialLinksProps {
  className?: string;
  /** Text shown instead of icons when no profile URL is confirmed yet. Omit to render nothing. */
  pendingLabel?: string;
}

export function SocialLinks({ className = '', pendingLabel }: SocialLinksProps) {
  const profiles = useSocialProfiles().filter((profile) => profile.url);

  if (profiles.length === 0) {
    if (!pendingLabel) return null;
    return (
      <ul className={`social-links ${className}`.trim()} aria-label="Social media">
        <li className="social-links__pending">{pendingLabel}</li>
      </ul>
    );
  }

  return (
    <ul className={`social-links ${className}`.trim()} aria-label="Social media">
      {profiles.map((profile) => {
        const Icon = SOCIAL_ICONS[profile.id];
        return (
          <li key={profile.id}>
            <a
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Top Tier Mobile Detailing on ${profile.label} (opens in a new tab)`}
              title={profile.label}
            >
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
