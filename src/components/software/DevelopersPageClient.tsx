'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Code2, Database, Gauge, Github, Mail, MessageCircle, Smartphone } from 'lucide-react';
import SmoothScroll from '@/components/SmoothScroll';
import SoftwareNavbar from '@/components/software/SoftwareNavbar';
import SoftwareFooter from '@/components/software/SoftwareFooter';
import TechSkillsSection from '@/components/TechSkillsSection';
import { BRAND_DATA, SOFTWARE_PROJECTS, type SoftwareProject } from '@/data/portfolioData';
import { SW_ROUTES } from '@/lib/routes';
import { usePrefersReducedMotion } from '@/lib/motion/useMotion';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const FILTERS = ['All', 'Go', 'Next.js', 'TypeScript', 'PostgreSQL', 'Flutter'] as const;
type Filter = (typeof FILTERS)[number];

const STATUS_STYLE: Record<SoftwareProject['status'], string> = {
  Live: 'text-glg-emerald border-glg-emerald/40',
  Completed: 'text-glg-gold border-glg-gold/40',
  'In Development': 'text-amber-300 border-amber-300/40',
  Prototype: 'text-glg-text-secondary border-glg-line/20',
};

const PRINCIPLES = [
  {
    icon: Gauge,
    title: 'Fast on slow data',
    text: 'Pages are built ahead of time and served as static files, with small scripts and compressed images, so they open quickly on mobile data.',
    span: 'md:col-span-2',
  },
  {
    icon: Database,
    title: 'Money and bookings in transactions',
    text: 'Ledger and payment code, like our LightEx exchange back end, runs inside database transactions in Go and PostgreSQL, so a half-finished payment never shows up as paid.',
    span: 'md:row-span-2',
  },
  {
    icon: Code2,
    title: 'Typed end to end',
    text: 'TypeScript in strict mode on the web and Go on the server, so mistakes show up at build time instead of in front of customers.',
    span: '',
  },
  {
    icon: Smartphone,
    title: 'Built for phones and WhatsApp',
    text: 'Most of our clients’ customers arrive on a phone, so booking, ordering and enquiries end in a ready-made WhatsApp message.',
    span: '',
  },
];

function matches(p: SoftwareProject, f: Filter) {
  if (f === 'All') return true;
  return p.techStack.some((t) => t.toLowerCase().startsWith(f.toLowerCase()));
}

export default function DevelopersPageClient() {
  const [filter, setFilter] = useState<Filter>('All');
  const rootRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  const projects = useMemo(() => SOFTWARE_PROJECTS.filter((p) => matches(p, filter)), [filter]);
  const liveCount = SOFTWARE_PROJECTS.filter((p) => p.status === 'Live').length;
  const withCode = SOFTWARE_PROJECTS.filter((p) => p.githubUrl).length;

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.from('.dev-reveal', { opacity: 0, y: 20, duration: 0.7, stagger: 0.07, ease: 'power3.out' });
      gsap.from('.dev-tile', {
        opacity: 0,
        y: 28,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.dev-bento', start: 'top 80%' },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [prefersReduced]);

  const partnerWhatsapp = `https://wa.me/${BRAND_DATA.softwareWhatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    "Hello Great Light Group, I'm a developer and I'd like to talk about working together."
  )}`;

  return (
    <div ref={rootRef} className="theme-dev min-h-screen">
      <SmoothScroll>
        <SoftwareNavbar />
        <main id="main">
          {/* Hero */}
          <section className="relative overflow-hidden pt-32 sm:pt-36 pb-16 lg:pb-24">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  'linear-gradient(rgb(var(--glg-line) / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--glg-line) / 0.05) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
                maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)',
                WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black, transparent)',
              }}
            />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <p className="dev-reveal font-mono text-sm text-glg-emerald mb-5">$ whoami --team great-light-group</p>
                <h1 className="dev-reveal text-[2.4rem] leading-[1.05] sm:text-6xl font-bold tracking-[-0.035em] text-glg-text-primary">
                  How we build software.
                </h1>
                <p className="dev-reveal mt-6 text-lg leading-relaxed text-glg-text-secondary max-w-2xl">
                  We build websites, booking systems and apps for businesses in Ghana. This page is for developers,
                  technical partners and anyone who wants to check the engineering before hiring us.
                </p>
                <div className="dev-reveal mt-8 flex flex-col sm:flex-row gap-3">
                  <a href="#systems" className="sw-btn sw-btn-primary">
                    See the systems
                    <ArrowRight className="w-4 h-4" aria-hidden />
                  </a>
                  <a href={BRAND_DATA.github} target="_blank" rel="noopener noreferrer" className="sw-btn sw-btn-ghost">
                    <Github className="w-4 h-4" aria-hidden />
                    github.com/thunderlight247
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 dev-reveal">
                <div className="sw-code p-5 sm:p-6 text-glg-text-secondary">
                  <div className="flex items-center gap-1.5 mb-4" aria-hidden>
                    <span className="w-2.5 h-2.5 rounded-full bg-glg-line/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-glg-line/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-glg-line/15" />
                    <span className="ml-2 text-[11px] text-glg-text-muted">stack.yml</span>
                  </div>
                  <dl className="space-y-1.5 text-[13px]">
                    {[
                      ['web', 'Next.js, React, TypeScript, Tailwind'],
                      ['motion', 'GSAP, Lenis, Framer Motion'],
                      ['server', 'Go, Cloudflare Workers'],
                      ['data', 'PostgreSQL, SQLite, Sanity'],
                      ['mobile', 'Flutter, Dart'],
                      ['ship', 'Docker, Vercel, Cloudflare'],
                    ].map(([k, v]) => (
                      <div key={k} className="flex gap-3">
                        <dt className="text-glg-emerald w-16 shrink-0">{k}:</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 pt-4 border-t border-glg-line/10 grid grid-cols-3 gap-3 text-center">
                    <div>
                      <div className="text-xl font-bold text-glg-text-primary">{SOFTWARE_PROJECTS.length}</div>
                      <div className="text-[11px] text-glg-text-muted">projects</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-glg-text-primary">{liveCount}</div>
                      <div className="text-[11px] text-glg-text-muted">live</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-glg-text-primary">{withCode}</div>
                      <div className="text-[11px] text-glg-text-muted">with code links</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* How we build */}
          <section className="py-16 lg:py-24 border-t border-glg-line/5" aria-labelledby="principles-title">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="sw-eyebrow mb-3 font-mono normal-case tracking-normal">// how we build</p>
              <h2 id="principles-title" className="sw-h2 mb-10 max-w-2xl">
                Four habits behind every site and app.
              </h2>
              <div className="dev-bento grid md:grid-cols-3 md:auto-rows-[minmax(170px,auto)] gap-4">
                {PRINCIPLES.map(({ icon: Icon, title, text, span }) => (
                  <article key={title} className={`dev-tile sw-card p-6 flex flex-col ${span}`}>
                    <Icon className="w-6 h-6 text-glg-emerald mb-5" aria-hidden />
                    <h3 className="text-lg font-semibold text-glg-text-primary mb-2">{title}</h3>
                    <p className="text-sm leading-relaxed text-glg-text-secondary">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Systems */}
          <section id="systems" className="py-16 lg:py-24 border-t border-glg-line/5 scroll-mt-20" aria-labelledby="systems-title">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                <div>
                  <p className="sw-eyebrow mb-3 font-mono normal-case tracking-normal">// systems</p>
                  <h2 id="systems-title" className="sw-h2">Everything we&rsquo;ve built, by stack.</h2>
                </div>
                <div role="group" aria-label="Filter by technology" className="flex flex-wrap gap-2">
                  {FILTERS.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFilter(f)}
                      aria-pressed={filter === f}
                      className={`font-mono text-xs px-3 py-2 rounded-md border transition-colors ${
                        filter === f
                          ? 'bg-glg-emerald text-glg-onaccent border-glg-emerald'
                          : 'border-glg-line/15 text-glg-text-secondary hover:border-glg-emerald/60 hover:text-glg-text-primary'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <ul className="divide-y divide-glg-line/10 border-y border-glg-line/10">
                {projects.map((p) => (
                  <li key={p.id} className="py-5 grid gap-3 md:grid-cols-12 md:items-center">
                    <div className="md:col-span-5">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <Link href={SW_ROUTES.project(p.id)} className="font-semibold text-glg-text-primary hover:text-glg-emerald">
                          {p.title}
                        </Link>
                        <span className={`font-mono text-[11px] px-2 py-0.5 rounded border ${STATUS_STYLE[p.status]}`}>
                          {p.status}
                        </span>
                      </div>
                      <p className="text-sm text-glg-text-muted mt-1 line-clamp-2">{p.subtitle}</p>
                    </div>
                    <ul className="md:col-span-5 flex flex-wrap gap-1.5" aria-label={`${p.title} stack`}>
                      {p.techStack.slice(0, 6).map((t) => (
                        <li key={t} className="font-mono text-[11px] px-2 py-0.5 rounded bg-glg-line/5 text-glg-text-secondary">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className="md:col-span-2 flex md:justify-end gap-4 text-sm">
                      <Link href={SW_ROUTES.project(p.id)} className="inline-flex items-center gap-1 text-glg-emerald hover:underline">
                        Details
                      </Link>
                      {p.githubUrl && (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-glg-text-secondary hover:text-glg-text-primary"
                          aria-label={`${p.title} code on GitHub`}
                        >
                          <Github className="w-4 h-4" aria-hidden />
                          Code
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              {projects.length === 0 && <p className="py-8 text-glg-text-muted">No projects with that stack yet.</p>}
            </div>
          </section>

          {/* Skills (existing section, themed) */}
          <TechSkillsSection />

          {/* Work with us */}
          <section id="contact" className="py-16 lg:py-24 border-t border-glg-line/5 scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="sw-card p-8 sm:p-12 grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <p className="sw-eyebrow mb-3 font-mono normal-case tracking-normal">// work with us</p>
                  <h2 className="sw-h2 mb-3">Building something and need a hand?</h2>
                  <p className="text-glg-text-secondary leading-relaxed">
                    Whether you&rsquo;re a developer, an agency or a founder, send a message with what you&rsquo;re
                    building and the stack you use, and we&rsquo;ll reply.
                  </p>
                </div>
                <div className="lg:col-span-5 flex flex-col gap-3">
                  <a href={partnerWhatsapp} target="_blank" rel="noopener noreferrer" className="sw-btn sw-btn-primary">
                    <MessageCircle className="w-4 h-4" aria-hidden />
                    Message us on WhatsApp
                  </a>
                  <a href={`mailto:${BRAND_DATA.email}?subject=${encodeURIComponent('Working together')}`} className="sw-btn sw-btn-ghost">
                    <Mail className="w-4 h-4" aria-hidden />
                    Email us
                  </a>
                  <Link href={SW_ROUTES.home} className="inline-flex items-center justify-center gap-1 text-sm text-glg-text-muted hover:text-glg-text-primary mt-1">
                    Need a website for your business instead? <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>
        <SoftwareFooter />
      </SmoothScroll>
    </div>
  );
}
