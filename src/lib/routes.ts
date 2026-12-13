/**
 * Where each part of the site lives.
 *
 * One repo builds four ways (see scripts/build-site.mjs and docs/SUBDOMAIN_SPLIT.md):
 *   all      greatlightgroup.com with /software and /media inside it (today's site)
 *   software software.greatlightgroup.com, software pages at the top level
 *   media    media.greatlightgroup.com, media pages at the top level
 *   gateway  greatlightgroup.com as the front door only, redirecting old paths
 *
 * The build script sets the NEXT_PUBLIC_* variables below for each build. With none set,
 * everything falls back to today's single site, so `next build` on its own is unchanged.
 * Every software link goes through sw() and every media link through media(), so pages and
 * components never hard-code /software or /media.
 */

const trimSlash = (s: string) => s.replace(/\/+$/, '');

export type SiteDivision = 'all' | 'software' | 'media' | 'gateway';

/** Which site this build is. */
export const SITE_DIVISION = (process.env.NEXT_PUBLIC_SITE_DIVISION || 'all') as SiteDivision;

/** Public address of the host this build is served from (for metadataBase and assets). */
export const SITE_URL = trimSlash(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://greatlightgroup.com');

/** Public address of the group's gateway (organisation details, structured data). */
export const GATEWAY_SITE_URL = trimSlash(
  process.env.NEXT_PUBLIC_GATEWAY_SITE_URL ?? 'https://greatlightgroup.com'
);

/** Link to the gateway page that links both divisions. */
export const GATEWAY_URL = process.env.NEXT_PUBLIC_GATEWAY_URL ?? '/';

/* ----------------------------------------------------------------------------------------
 * Software division
 * -------------------------------------------------------------------------------------- */

/** Path prefix of the software division ("/software" in the single site, "" on its own host). */
export const SOFTWARE_BASE = trimSlash(process.env.NEXT_PUBLIC_SOFTWARE_BASE ?? '/software');

/** Absolute public address of the software division, for canonical links and sharing. */
export const SOFTWARE_SITE_URL = trimSlash(
  process.env.NEXT_PUBLIC_SOFTWARE_SITE_URL ?? 'https://greatlightgroup.com/software'
);

/** Link to the software home from another division or the gateway. */
export const SOFTWARE_URL = process.env.NEXT_PUBLIC_SOFTWARE_URL ?? (SOFTWARE_BASE || '/');

/* ----------------------------------------------------------------------------------------
 * Media division
 * -------------------------------------------------------------------------------------- */

/** Path prefix of the media division ("/media" in the single site, "" on its own host). */
export const MEDIA_BASE = trimSlash(process.env.NEXT_PUBLIC_MEDIA_BASE ?? '/media');

/** Absolute public address of the media division, for canonical links and sharing. */
export const MEDIA_SITE_URL = trimSlash(
  process.env.NEXT_PUBLIC_MEDIA_SITE_URL ?? 'https://greatlightgroup.com/media'
);

/** Link to the media home from another division or the gateway. */
export const MEDIA_URL = process.env.NEXT_PUBLIC_MEDIA_URL ?? (MEDIA_BASE || '/');

/* ----------------------------------------------------------------------------------------
 * Helpers
 * -------------------------------------------------------------------------------------- */

function join(base: string, path: string): string {
  if (!path || path === '/') return base || '/';
  if (path.startsWith('#')) return base ? `${base}${path}` : `/${path}`;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

function absolute(siteUrl: string, path: string): string {
  if (!path || path === '/') return siteUrl;
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}

/** A link inside the software division, e.g. sw('/projects') or sw('#contact'). */
export function sw(path = ''): string {
  return join(SOFTWARE_BASE, path);
}

/** A link inside the media division, e.g. media('/services') or media('#reels'). */
export function media(path = ''): string {
  return join(MEDIA_BASE, path);
}

/** Full public address of a software page, for canonical and sharing links. */
export function swUrl(path = ''): string {
  return absolute(SOFTWARE_SITE_URL, path);
}

/** Full public address of a media page, for canonical and sharing links. */
export function mediaUrl(path = ''): string {
  return absolute(MEDIA_SITE_URL, path);
}

/** Full public address of a file in /public on this build's own host. */
export function assetUrl(path: string): string {
  return path.startsWith('http') ? path : absolute(SITE_URL, path);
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

/** Media pages, in one place. */
export const MEDIA_ROUTES = {
  home: media('/'),
  reels: media('#reels'),
  photography: media('#photography'),
  ethos: media('#ethos'),
  contact: media('#contact'),
  services: media('/services'),
  reviews: media('/reviews'),
};
