/** The two static pages built by Vite: the single-page home site and the dedicated Google Reviews page. */
export type SitePage = 'home' | 'reviews';

/**
 * Home sections use hash links (#services). On the Reviews page those links must return to the
 * home page first (/#services), while real pages such as /reviews/ stay as they are.
 */
export function resolveHref(href: string, page: SitePage): string {
  if (!href.startsWith('#')) return href;
  return page === 'home' ? href : `/${href}`;
}
