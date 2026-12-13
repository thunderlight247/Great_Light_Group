import type { Viewport } from 'next';

/**
 * Everything under /software shares this layout: the light "client" theme, with the
 * developer page switching to the dark "dev" theme inside it. On software.greatlightgroup.com
 * (SITE_DIVISION=software) this folder becomes a route group, so these pages sit at the
 * top level and this layout wraps all of them. See docs/SUBDOMAIN_SPLIT.md.
 */
export const viewport: Viewport = {
  themeColor: '#f5f3ed',
};

export default function SoftwareLayout({ children }: { children: React.ReactNode }) {
  return <div className="theme-client min-h-screen">{children}</div>;
}
