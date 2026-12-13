import type { Viewport } from 'next';

/**
 * Everything under /software shares this layout: the light "client" theme, with the
 * developer page switching to the dark "dev" theme inside it. When the software division
 * moves to software.greatlightgroup.com, this file becomes that site's root layout.
 */
export const viewport: Viewport = {
  themeColor: '#f5f3ed',
};

export default function SoftwareLayout({ children }: { children: React.ReactNode }) {
  return <div className="theme-client min-h-screen">{children}</div>;
}
