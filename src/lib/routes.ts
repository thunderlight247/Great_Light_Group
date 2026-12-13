/**
 * Where each part of the site lives.
 *
 * Today the software division is served at greatlightgroup.com/software. To move it to
 * software.greatlightgroup.com later, build the software site with
 * NEXT_PUBLIC_SOFTWARE_BASE="" (so links become /projects, /services, ...) and point the
 * cross-links at the other hosts with NEXT_PUBLIC_MEDIA_URL and NEXT_PUBLIC_GATEWAY_URL.
 * Every software link goes through sw(), so nothing else has to change.
 * See docs/SUBDOMAIN_SPLIT.md.
 */

const trimSlash = (s: string) => s.replace(/\/+$/, '');

/** Path prefix of the software division ("/software" now, "" on its own subdomain). */
export const SOFTWARE_BASE = trimSlash(process.env.NEXT_PUBLIC_SOFTWARE_BASE ?? '/software');

/** Absolute public address of the software division, for canonical links and sharing. */
export const SOFTWARE_SITE_URL = trimSlash(
  process.env.NEXT_PUBLIC_SOFTWARE_SITE_URL ?? 'https://greatlightgroup.com/software'
);

/** The media division (a path now, a full address once it has its own subdomain). */
export const MEDIA_URL = process.env.NEXT_PUBLIC_MEDIA_URL ?? '/media';

/** The group's gateway page that links both divisions. */
export const GATEWAY_URL = process.env.NEXT_PUBLIC_GATEWAY_URL ?? '/';

/** A link inside the software division, e.g. sw('/projects') or sw('#contact'). */
export function sw(path = ''): string {
  if (!path || path === '/') return SOFTWARE_BASE || '/';
  if (path.startsWith('#')) return SOFTWARE_BASE ? `${SOFTWARE_BASE}${path}` : `/${path}`;
  return `${SOFTWARE_BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Software pages, in one place. */
export const SW_ROUTES = {
  home: sw('/'),
  projects: sw('/projects'),
  project: (id: string) => sw(`/projects/${id}`),
  services: sw('/services'),
  reviews: sw('/reviews'),
  developers: sw('/developers'),
  contact: sw('#contact'),
};
