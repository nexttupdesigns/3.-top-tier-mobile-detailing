import { site } from '../data/site';
import { resolveHref, type SitePage } from '../lib/navigation';
import { Logo } from './Logo';
import { SocialLinks } from './SocialLinks';
import { Mail, MapPin, Phone } from './Icons';

interface FooterProps {
  /** Keeps home-page links working from the Reviews page. */
  page?: SitePage;
}

export function Footer({ page = 'home' }: FooterProps) {
  const year = new Date().getFullYear();
  const { contact } = site;
  const homeHref = page === 'home' ? '#top' : '/';

  return (
    <footer className="site-footer" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="visually-hidden">
        Site footer
      </h2>
      <div className="site-footer__accent" aria-hidden="true" />
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <a href={homeHref} aria-label="Top Tier Mobile Detailing — back to top">
              <Logo />
            </a>
            <p className="site-footer__description">{site.footer.description}</p>
            {/* Icons for confirmed profiles only. Until then the visitor sees the "coming soon" note. */}
            <SocialLinks className="site-footer__social" pendingLabel={site.social.pendingLabel} />
          </div>

          <nav className="site-footer__col" aria-label="Footer navigation">
            <h3 className="site-footer__heading">Explore</h3>
            <ul>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a href={resolveHref(item.href, page)}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href={resolveHref('#booking', page)}>Book Your Detail</a>
              </li>
            </ul>
          </nav>

          <nav className="site-footer__col" aria-label="Services">
            <h3 className="site-footer__heading">Services</h3>
            <ul>
              {site.services.map((service) => (
                <li key={service.id}>
                  <a href={resolveHref('#services', page)}>{service.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Service Area</h3>
            <p className="site-footer__areas">
              {site.serviceArea.areas.map((area) => area.name).join(' · ')} and surrounding communities.
            </p>
            <h3 className="site-footer__heading site-footer__heading--spaced">Contact</h3>
            <ul className="site-footer__contact">
              <li>
                <MapPin aria-hidden="true" />
                <span>Temecula, California — mobile service only</span>
              </li>
              {contact.phone ? (
                <li>
                  <Phone aria-hidden="true" />
                  <a href={`tel:${contact.phone}`} aria-label={`Call ${site.name} at ${contact.phoneDisplay || contact.phone}`}>
                    {contact.phoneDisplay || contact.phone}
                  </a>
                </li>
              ) : null}
              {contact.email ? (
                <li>
                  <Mail aria-hidden="true" />
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </li>
              ) : null}
              {!contact.phone && !contact.email ? (
                <li className="site-footer__contact-pending">
                  <Mail aria-hidden="true" />
                  <span>Phone and email coming soon — send a booking request in the meantime.</span>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <nav className="site-footer__legal" aria-label="Legal">
            <a href="/terms.html">Terms of Use</a>
            <span aria-hidden="true"> · </span>
            <a href="/privacy.html">Privacy Policy</a>
          </nav>
          <p className="site-footer__bottom-meta">
            Mobile detailing in Temecula, California
            <span aria-hidden="true"> · </span>
            Photography: business photos and licensed stock imagery for illustration
          </p>
        </div>

        <p className="site-footer__credit">{site.footer.credit}</p>
      </div>
    </footer>
  );
}
