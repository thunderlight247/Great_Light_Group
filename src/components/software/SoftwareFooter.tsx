import Image from 'next/image';
import Link from 'next/link';
import { Github, Mail, MessageCircle } from 'lucide-react';
import { BRAND_DATA } from '@/data/portfolioData';
import { SW_ROUTES, MEDIA_URL, GATEWAY_URL } from '@/lib/routes';

const phoneDisplay = '+233 59 427 3358';

/** Software footer. Follows the page theme (light on business pages, dark on the developer page). */
export default function SoftwareFooter() {
  return (
    <footer className="relative z-10 border-t border-glg-line/10 bg-glg-bg-subtle/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link href={SW_ROUTES.home} className="inline-flex items-center gap-3">
            <span className="relative w-10 h-10 rounded-full overflow-hidden ring-1 ring-glg-gold-dark/60">
              <Image src={BRAND_DATA.logo} alt="" fill sizes="40px" className="object-cover" />
            </span>
            <span className="font-bold text-glg-text-primary">{BRAND_DATA.name} Software</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-glg-text-secondary max-w-sm">
            Websites, booking systems and apps for businesses in Ghana.
          </p>
          <p className="mt-3 text-sm italic text-glg-gold">&ldquo;{BRAND_DATA.motto}&rdquo;</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 text-sm">
          <h2 className="font-semibold text-glg-text-primary mb-3">Pages</h2>
          <ul className="space-y-2.5 text-glg-text-secondary">
            <li><Link className="hover:text-glg-emerald" href={SW_ROUTES.projects}>Our work</Link></li>
            <li><Link className="hover:text-glg-emerald" href={SW_ROUTES.services}>Prices and care plans</Link></li>
            <li><Link className="hover:text-glg-emerald" href={SW_ROUTES.reviews}>Reviews</Link></li>
            <li><Link className="hover:text-glg-emerald" href={SW_ROUTES.developers}>For developers</Link></li>
            <li><Link className="hover:text-glg-emerald" href={MEDIA_URL}>Media division</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-4 text-sm">
          <h2 className="font-semibold text-glg-text-primary mb-3">Talk to us</h2>
          <ul className="space-y-3 text-glg-text-secondary">
            <li>
              <a
                className="inline-flex items-center gap-2.5 hover:text-glg-emerald"
                href={`https://wa.me/${BRAND_DATA.softwareWhatsappNumber.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4 text-glg-emerald" aria-hidden />
                {phoneDisplay} (WhatsApp and calls)
              </a>
            </li>
            <li>
              <a className="inline-flex items-center gap-2.5 hover:text-glg-emerald break-all" href={`mailto:${BRAND_DATA.email}`}>
                <Mail className="w-4 h-4 text-glg-emerald shrink-0" aria-hidden />
                {BRAND_DATA.email}
              </a>
            </li>
            <li>
              <a className="inline-flex items-center gap-2.5 hover:text-glg-emerald" href={BRAND_DATA.github} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 text-glg-emerald" aria-hidden />
                github.com/thunderlight247
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-glg-line/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row gap-2 justify-between text-xs text-glg-text-muted">
          <span>&copy; {new Date().getFullYear()} {BRAND_DATA.name}</span>
          <Link href={GATEWAY_URL} className="hover:text-glg-text-primary">greatlightgroup.com</Link>
        </div>
      </div>
    </footer>
  );
}
