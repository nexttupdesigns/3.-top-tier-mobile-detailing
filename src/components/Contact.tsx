import type { ComponentType, SVGProps } from 'react';
import { site } from '../data/site';
import { Reveal } from './Reveal';
import { SOCIAL_ICONS, useSocialProfiles } from './SocialLinks';
import { ArrowRight, Mail, Phone } from './Icons';

interface ContactTile {
  key: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  href: string | null;
  actionLabel: string;
  external?: boolean;
}

export function Contact() {
  const { contact, contactSection } = site;
  const social = useSocialProfiles();
  const byId = (id: string) => social.find((profile) => profile.id === id);

  const instagram = byId('instagram');
  const facebook = byId('facebook');
  // TikTok, Google Business Profile and YouTube appear as tiles only when a confirmed URL exists.
  const extraSocial = social.filter((profile) => profile.url && profile.id !== 'instagram' && profile.id !== 'facebook');

  const tiles: ContactTile[] = [
    {
      key: 'phone',
      icon: Phone,
      label: 'Call or text',
      value: contact.phone ? contact.phoneDisplay || contact.phone : 'Phone number coming soon',
      href: contact.phone ? `tel:${contact.phone}` : null,
      actionLabel: contact.phone ? 'Call Now' : 'Coming Soon',
    },
    {
      key: 'email',
      icon: Mail,
      label: 'Email',
      value: contact.email || 'Email address coming soon',
      href: contact.email ? `mailto:${contact.email}` : null,
      actionLabel: contact.email ? 'Send an Email' : 'Coming Soon',
    },
    {
      key: 'instagram',
      icon: SOCIAL_ICONS.instagram,
      label: 'Instagram',
      value: instagram?.url ? 'See our latest details' : 'Profile coming soon',
      href: instagram?.url || null,
      actionLabel: instagram?.url ? 'Follow on Instagram' : 'Coming Soon',
      external: true,
    },
    {
      key: 'facebook',
      icon: SOCIAL_ICONS.facebook,
      label: 'Facebook',
      value: facebook?.url ? 'Connect with us' : 'Page coming soon',
      href: facebook?.url || null,
      actionLabel: facebook?.url ? 'Follow on Facebook' : 'Coming Soon',
      external: true,
    },
    ...extraSocial.map((profile) => ({
      key: profile.id,
      icon: SOCIAL_ICONS[profile.id],
      label: profile.label,
      value: 'Official profile',
      href: profile.url,
      actionLabel: `Visit on ${profile.label}`,
      external: true,
    })),
  ];

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__head">
          <Reveal>
            <p className="eyebrow">{site.contactSection.eyebrow}</p>
            <h2 id="contact-title" className="section-title contact__title">
              {site.contactSection.titleLineOne}
              <br />
              <span className="text-silver">{site.contactSection.titleLineTwo}</span>
            </h2>
          </Reveal>
          <Reveal delay={140} className="contact__head-aside">
            <p className="lead">{site.contactSection.body}</p>
          </Reveal>
        </div>

        <ul className="contact__tiles">
          {tiles.map((tile, i) => {
            const Icon = tile.icon;
            return (
              <Reveal as="li" key={tile.key} className={`contact-tile${tile.href ? '' : ' contact-tile--pending'}`} delay={i * 80}>
                <span className="contact-tile__icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="contact-tile__label">{tile.label}</span>
                <span className="contact-tile__value">{tile.value}</span>
                {tile.href ? (
                  <a
                    className="contact-tile__action"
                    href={tile.href}
                    {...(tile.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {tile.actionLabel}
                    <ArrowRight className="contact-tile__action-icon" />
                  </a>
                ) : (
                  <span className="contact-tile__action contact-tile__action--disabled" aria-disabled="true">
                    {tile.actionLabel}
                  </span>
                )}
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="contact__banner" delay={120}>
          <div className="contact__banner-text">
            <p className="contact__banner-title">{contactSection.bannerTitle}</p>
            <p className="contact__banner-body">{contactSection.bannerBody}</p>
          </div>
          <a className="btn btn--primary btn--lg" href="#booking">
            Book Your Detail
            <ArrowRight className="btn__icon" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
