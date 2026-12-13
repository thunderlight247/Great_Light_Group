'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, MessageCircle, Terminal, ArrowUpRight } from 'lucide-react';
import { BRAND_DATA } from '@/data/portfolioData';
import { SW_ROUTES, MEDIA_URL, GATEWAY_URL } from '@/lib/routes';

const NAV = [
  { href: SW_ROUTES.projects, label: 'Our work' },
  { href: SW_ROUTES.services, label: 'Prices' },
  { href: SW_ROUTES.reviews, label: 'Reviews' },
  { href: SW_ROUTES.developers, label: 'For developers', dev: true },
];

const whatsappHref = `https://wa.me/${BRAND_DATA.softwareWhatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
  'Hello Great Light Group, I would like a website for my business.'
)}`;

/**
 * Software navigation. Colours come from the page theme, so the same bar is light on the
 * business pages and dark on the developer page.
 */
export default function SoftwareNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || '';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on Escape and stop the page behind it from scrolling.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => pathname.replace(/\/$/, '').startsWith(href.replace(/\/$/, ''));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-300 ${
        scrolled || open ? 'glass-nav py-2.5' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link href={SW_ROUTES.home} className="flex items-center gap-3 rounded-xl" aria-label="Great Light Group Software, home">
          <span className="relative w-10 h-10 rounded-full overflow-hidden ring-1 ring-glg-gold-dark/60 shrink-0">
            <Image src={BRAND_DATA.logo} alt="" fill sizes="40px" className="object-cover" priority />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-bold text-[15px] sm:text-base tracking-tight text-glg-text-primary">
              {BRAND_DATA.name}
            </span>
            <span className="text-xs font-medium text-glg-emerald">Software</span>
          </span>
        </Link>

        <nav aria-label="Software" className="hidden md:flex items-center gap-1 text-sm font-medium">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full transition-colors ${
                isActive(item.href)
                  ? 'bg-glg-emerald/10 text-glg-emerald'
                  : 'text-glg-text-secondary hover:text-glg-text-primary hover:bg-glg-line/5'
              }`}
            >
              {item.dev && <Terminal className="w-3.5 h-3.5" aria-hidden />}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link
            href={MEDIA_URL}
            className="hidden lg:inline-flex items-center gap-1 px-3 py-2 text-sm text-glg-text-muted hover:text-glg-text-primary transition-colors"
          >
            Media <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
          </Link>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="sw-btn sw-btn-primary !min-h-[42px] !text-sm">
            <MessageCircle className="w-4 h-4" aria-hidden />
            Get a quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden w-11 h-11 rounded-full flex items-center justify-center text-glg-text-primary hover:bg-glg-line/5"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="sw-mobile-menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div id="sw-mobile-menu" className="md:hidden px-4 pt-3 pb-6 max-h-[calc(100dvh-64px)] overflow-y-auto">
          <nav aria-label="Software" className="flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`flex items-center justify-between py-4 border-b border-glg-line/10 text-lg font-semibold ${
                  isActive(item.href) ? 'text-glg-emerald' : 'text-glg-text-primary'
                }`}
              >
                <span className="flex items-center gap-2">
                  {item.dev && <Terminal className="w-4 h-4" aria-hidden />}
                  {item.label}
                </span>
                <ArrowUpRight className="w-4 h-4 text-glg-text-muted" aria-hidden />
              </Link>
            ))}
          </nav>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="sw-btn sw-btn-primary w-full mt-6"
          >
            <MessageCircle className="w-5 h-5" aria-hidden />
            Get a quote on WhatsApp
          </a>
          <div className="mt-5 flex items-center justify-center gap-6 text-sm text-glg-text-muted">
            <Link href={GATEWAY_URL} onClick={() => setOpen(false)} className="py-2 hover:text-glg-text-primary">
              Great Light Group home
            </Link>
            <Link href={MEDIA_URL} onClick={() => setOpen(false)} className="py-2 hover:text-glg-text-primary">
              Media division
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
