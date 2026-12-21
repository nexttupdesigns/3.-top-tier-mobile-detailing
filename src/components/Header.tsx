import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { site } from '../data/site';
import { resolveHref, type SitePage } from '../lib/navigation';
import { Logo } from './Logo';
import { ArrowRight, Phone } from './Icons';
import { SocialLinks } from './SocialLinks';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useEscapeKey } from '../hooks/useEscapeKey';

interface HeaderProps {
  /** The home page uses in-page hash links; the Reviews page sends them back to the home page. */
  page?: SitePage;
}

export function Header({ page = 'home' }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useBodyScrollLock(open);
  useEscapeKey(open, () => setOpen(false));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 961px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  const closeMenu = () => setOpen(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  const homeHref = page === 'home' ? '#top' : '/';
  const bookHref = resolveHref('#booking', page);

  // Mobile menu: move focus into the menu on open, keep Tab inside the menu and the toggle,
  // and restore focus when the menu closes.
  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const toggle = toggleRef.current;
    if (!menu || !toggle) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const menuFocusables = () => Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));

    const focusTimer = window.setTimeout(() => {
      menuFocusables()[0]?.focus({ preventScroll: true });
    }, 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const items = [toggle, ...menuFocusables()];
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      const inside = current instanceof Node && (menu.contains(current) || current === toggle);

      if (event.shiftKey) {
        if (current === first || !inside) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !inside) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      (previouslyFocused ?? toggle).focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
    <header className={`site-header${scrolled || open || page === 'reviews' ? ' is-solid' : ''}`}>
      <div className="container site-header__inner">
        <a className="site-header__brand" href={homeHref} aria-label="Top Tier Mobile Detailing — back to top" onClick={closeMenu}>
          <Logo />
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            {site.nav.map((item) => {
              const current = page === 'reviews' && item.href === '/reviews/';
              return (
                <li key={item.href}>
                  <a
                    className="site-nav__link"
                    href={resolveHref(item.href, page)}
                    aria-current={current ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="site-header__actions">
          {/* Confirmed Instagram profile only; renders nothing when no profile URL is set. */}
          <SocialLinks className="site-header__social" />
          {site.contact.phone ? (
            <a
              className="site-header__phone"
              href={`tel:${site.contact.phone}`}
              aria-label={`Call ${site.name} at ${site.contact.phoneDisplay || site.contact.phone}`}
              title={`Call ${site.contact.phoneDisplay || site.contact.phone}`}
            >
              <Phone className="site-header__phone-icon" />
              <span className="site-header__phone-text">{site.contact.phoneDisplay || site.contact.phone}</span>
            </a>
          ) : null}
          <a className="btn btn--primary btn--sm site-header__cta" href={bookHref}>
            Book Your Detail
            <ArrowRight className="btn__icon" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className={`nav-toggle${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
          </button>
        </div>
      </div>
    </header>

      <div id="mobile-menu" ref={menuRef} className={`mobile-menu${open ? ' is-open' : ''}`} inert={!open}>
        <nav className="mobile-menu__nav container" aria-label="Mobile">
          <ul className="mobile-menu__list">
            {site.nav.map((item, i) => {
              const current = page === 'reviews' && item.href === '/reviews/';
              return (
                <li key={item.href} style={{ '--i': i } as CSSProperties}>
                  <a
                    className="mobile-menu__link"
                    href={resolveHref(item.href, page)}
                    aria-current={current ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    <span className="mobile-menu__index">{String(i + 1).padStart(2, '0')}</span>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mobile-menu__footer" style={{ '--i': site.nav.length } as CSSProperties}>
            <a className="btn btn--primary btn--lg" href={bookHref} onClick={closeMenu}>
              Book Your Detail
              <ArrowRight className="btn__icon" />
            </a>
            {site.contact.phone ? (
              <a className="btn btn--ghost btn--lg" href={`tel:${site.contact.phone}`} onClick={closeMenu}>
                <Phone className="btn__icon" />
                {site.contact.phoneDisplay || site.contact.phone}
              </a>
            ) : null}
            <p className="mobile-menu__meta">
              Temecula, California
              <span aria-hidden="true"> · </span>
              Mobile service — we come to you
            </p>
            {/* Confirmed social profiles only; renders nothing until URLs exist. */}
            <SocialLinks className="mobile-menu__social" />
          </div>
        </nav>
      </div>
    </>
  );
}
