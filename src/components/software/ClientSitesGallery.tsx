import { ArrowUpRight, Globe, MapPin } from 'lucide-react';
import { CLIENT_SITES } from '@/data/clientSites';

interface ClientSitesGalleryProps {
  /** "section" is a full-width page section; "embedded" sits inside a page that already has its own container. */
  variant?: 'section' | 'embedded';
}

/**
 * A gallery of client websites that are live today. Each card shows a real
 * screenshot and links to the live site in a new tab.
 */
export default function ClientSitesGallery({ variant = 'section' }: ClientSitesGalleryProps) {
  const content = (
    <>
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <div className="text-xs uppercase font-mono tracking-eyebrow text-glg-emerald font-semibold mb-3 flex items-center gap-2">
            <Globe className="w-4 h-4" />
            <span>Sites we&rsquo;ve built</span>
          </div>
          <h2 className="clamp-h2 font-serif font-bold text-glg-text-primary tracking-tight">
            Real businesses, <br />
            <span className="font-semibold text-glg-gold">live online today.</span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-glg-text-secondary leading-relaxed">
          Lodges, clinics, salons and shops across Ghana. Tap any of them to open the live site and see
          how it works for their customers.
        </p>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {CLIENT_SITES.map((site) => (
          <li key={site.id}>
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-full rounded-2xl glass-panel overflow-hidden flex flex-col transition-all duration-300 hover:border-glg-emerald/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-glg-gold"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-glg-bg/40 border-b border-glg-line/10">
                <img
                  src={site.image}
                  alt={site.imageAlt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="text-xs font-mono uppercase tracking-wider text-glg-text-muted mb-1">
                  {site.kind}
                </div>
                <h3 className="font-serif font-bold text-lg text-glg-text-primary leading-snug mb-1">{site.name}</h3>
                <div className="flex items-center gap-1.5 text-xs text-glg-text-muted mb-3">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span>{site.location}</span>
                </div>
                <p className="text-sm text-glg-text-secondary leading-relaxed mb-4">{site.line}</p>
                <div className="mt-auto flex items-center gap-1.5 text-xs font-mono font-bold text-glg-emerald group-hover:text-glg-text-primary transition-colors">
                  <span className="truncate">{site.displayUrl}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </>
  );

  if (variant === 'embedded') {
    return (
      <section id="client-sites" className="mt-20 scroll-mt-28">
        {content}
      </section>
    );
  }

  return (
    <section id="client-sites" className="py-20 md:py-28 relative border-b border-glg-gold/15 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{content}</div>
    </section>
  );
}
