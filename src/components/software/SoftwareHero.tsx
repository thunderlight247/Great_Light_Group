'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Briefcase, Clock, Globe, MessageCircle, Terminal, Wallet } from 'lucide-react';
import { CLIENT_SITES } from '@/data/clientSites';
import { SOFTWARE_OFFERS } from '@/data/offers';
import { SW_ROUTES } from '@/lib/routes';
import { usePrefersReducedMotion } from '@/lib/motion/useMotion';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const starter = SOFTWARE_OFFERS[0];
// Three real client sites for the screen stack beside the headline.
const heroSites = ['royal-solwezi', 'lovely-fobie', 'alba-medical']
  .map((id) => CLIENT_SITES.find((s) => s.id === id))
  .filter(Boolean) as typeof CLIENT_SITES;

const facts = [
  { icon: Globe, label: `${CLIENT_SITES.length} client sites live` },
  { icon: Wallet, label: `Websites from ${starter.price}` },
  { icon: Clock, label: starter.timeline },
  { icon: MessageCircle, label: 'Quote within 24 hours' },
];

/** A browser-window frame around a client screenshot. */
function ScreenFrame({ site, className, eager }: { site: (typeof CLIENT_SITES)[number]; className: string; eager?: boolean }) {
  return (
    <figure className={`hero-frame absolute sw-card overflow-hidden !rounded-2xl ${className}`}>
      <div className="flex items-center gap-1.5 px-3 h-7 border-b border-glg-line/10 bg-glg-bg-subtle">
        <span className="w-2 h-2 rounded-full bg-glg-line/20" />
        <span className="w-2 h-2 rounded-full bg-glg-line/20" />
        <span className="w-2 h-2 rounded-full bg-glg-line/20" />
        <span className="ml-2 text-[11px] text-glg-text-muted truncate">{site.displayUrl}</span>
      </div>
      <img
        src={site.image}
        alt={site.imageAlt}
        width={1200}
        height={750}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="w-full aspect-[16/10] object-cover object-top"
      />
    </figure>
  );
}

export default function SoftwareHero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', { opacity: 0, y: 24, duration: 0.8, stagger: 0.08, ease: 'power3.out' });
      gsap.from('.hero-frame', { opacity: 0, y: 40, scale: 0.96, duration: 1, stagger: 0.12, ease: 'expo.out', delay: 0.15 });
      // Gentle drift of the screen stack while the page scrolls past it.
      gsap.to('.hero-stack', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section ref={rootRef} className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-14 lg:pb-20">
      {/* Soft brand light behind the page, no images or canvas so it stays cheap on phones */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60rem 30rem at 85% -10%, rgb(var(--glg-gold-dark) / 0.16), transparent 60%), radial-gradient(40rem 24rem at -10% 20%, rgb(var(--glg-emerald) / 0.08), transparent 60%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-6">
          <p className="hero-reveal sw-eyebrow mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-glg-emerald" aria-hidden />
            Websites and apps for Ghanaian businesses
          </p>
          <h1 className="hero-reveal text-[2.5rem] leading-[1.04] sm:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.035em] text-glg-text-primary">
            Websites and apps that bring you{' '}
            <span className="relative whitespace-nowrap text-glg-emerald">
              customers.
              <svg aria-hidden viewBox="0 0 300 12" className="absolute left-0 -bottom-1.5 w-full h-3" preserveAspectRatio="none">
                <path d="M2 9 C 80 2, 200 2, 298 7" fill="none" stroke="rgb(var(--glg-gold-dark))" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="hero-reveal mt-6 text-lg leading-relaxed text-glg-text-secondary max-w-xl">
            Booking websites, Mobile Money deposits and custom apps for lodges, clinics, salons, shops and schools.
            Clear prices in cedis, and we reply on WhatsApp.
          </p>

          <div className="hero-reveal mt-8 flex flex-col sm:flex-row gap-3">
            <Link href={SW_ROUTES.services} className="sw-btn sw-btn-primary">
              See prices
              <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
            <a href="#client-sites" className="sw-btn sw-btn-ghost">
              See sites we&rsquo;ve built
            </a>
          </div>

          <ul className="hero-reveal mt-9 grid grid-cols-2 gap-x-6 gap-y-3 max-w-lg text-sm text-glg-text-secondary">
            {facts.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-glg-gold shrink-0" aria-hidden />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Screen stack of real client sites */}
        <div className="lg:col-span-6" aria-label="Screenshots of client websites">
          <div className="hero-stack relative mx-auto w-full max-w-[560px] aspect-[5/4] sm:aspect-[4/3]">
            {heroSites[1] && <ScreenFrame site={heroSites[1]} className="w-[62%] left-0 top-[4%] rotate-[-2deg]" />}
            {heroSites[2] && <ScreenFrame site={heroSites[2]} className="w-[58%] right-0 top-0 rotate-[2deg]" />}
            {heroSites[0] && <ScreenFrame site={heroSites[0]} eager className="w-[76%] left-[12%] bottom-0 z-10" />}
          </div>
        </div>
      </div>

      {/* Two doors: business owners and developers */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 lg:mt-20">
        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
          <a
            href="#offers"
            className="group sw-card flex items-center gap-4 p-5 hover:border-glg-emerald/40 transition-colors"
          >
            <span className="w-11 h-11 rounded-xl bg-glg-emerald/10 text-glg-emerald flex items-center justify-center shrink-0">
              <Briefcase className="w-5 h-5" aria-hidden />
            </span>
            <span className="flex-1">
              <span className="block font-semibold text-glg-text-primary">I run a business</span>
              <span className="block text-sm text-glg-text-muted">Offers, prices and how we work</span>
            </span>
            <ArrowRight className="w-5 h-5 text-glg-text-muted group-hover:text-glg-emerald group-hover:translate-x-0.5 transition" aria-hidden />
          </a>
          <Link
            href={SW_ROUTES.developers}
            className="theme-dev theme-section group flex items-center gap-4 p-5 rounded-[1.25rem] !bg-glg-bg-elevated border border-glg-line/5 hover:border-glg-emerald/50 transition-colors"
          >
            <span className="w-11 h-11 rounded-xl bg-glg-emerald/15 text-glg-emerald flex items-center justify-center shrink-0">
              <Terminal className="w-5 h-5" aria-hidden />
            </span>
            <span className="flex-1">
              <span className="block font-semibold text-glg-text-primary">I&rsquo;m a developer</span>
              <span className="block text-sm text-glg-text-secondary font-mono">Stack, code and how we build</span>
            </span>
            <ArrowRight className="w-5 h-5 text-glg-text-muted group-hover:text-glg-emerald group-hover:translate-x-0.5 transition" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
