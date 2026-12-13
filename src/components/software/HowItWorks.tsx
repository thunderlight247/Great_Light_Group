'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOW_IT_WORKS } from '@/data/offers';
import { usePrefersReducedMotion } from '@/lib/motion/useMotion';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

/** The six steps from first message to a live site, as a numbered path. */
export default function HowItWorks() {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.from('.step', {
        opacity: 0,
        y: 28,
        duration: 0.7,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 78%' },
      });
      gsap.fromTo(
        '.step-line',
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 75%', end: 'bottom 60%', scrub: true } }
      );
    }, ref);
    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section ref={ref} id="how-it-works" className="py-20 md:py-28 scroll-mt-20 bg-glg-bg-subtle/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="sw-eyebrow mb-3">How it works</p>
          <h2 className="sw-h2">From your first message to a live site in six steps.</h2>
        </div>

        <div className="relative">
          <div aria-hidden className="hidden lg:block absolute left-0 right-0 top-5 h-px bg-glg-line/10">
            <div className="step-line h-px origin-left bg-glg-gold-dark" />
          </div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-5">
            {HOW_IT_WORKS.map((step, i) => (
              <li key={step.title} className="step relative flex lg:block gap-4">
                <span className="relative z-10 w-10 h-10 rounded-full bg-glg-bg-elevated border border-glg-line/15 text-glg-emerald font-bold text-sm flex items-center justify-center shrink-0 lg:mb-5">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold text-glg-text-primary mb-1.5">{step.title.replace(/\.$/, '')}</h3>
                  <p className="text-sm leading-relaxed text-glg-text-secondary">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
