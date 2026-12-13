'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Clock, ChevronDown, ShieldCheck, Tag, Users } from 'lucide-react';
import {
  SOFTWARE_OFFERS,
  CARE_PLANS,
  CARE_PLANS_LINE,
  HOW_IT_WORKS,
  OFFERS_FAQ,
  selectOffer,
} from '@/data/offers';
import { sw } from '@/lib/routes';

interface OffersSectionProps {
  /** "summary" shows the four offer cards only; "full" adds what's included, care plans, steps and FAQ. */
  variant?: 'summary' | 'full';
  /** Render the heading as the page's h1 (used on the prices page). */
  asPageTitle?: boolean;
}

export default function OffersSection({ variant = 'full', asPageTitle = false }: OffersSectionProps) {
  const Heading = asPageTitle ? 'h1' : 'h2';
  const isFull = variant === 'full';
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="offers" className={`${asPageTitle ? 'pt-32 md:pt-40 pb-20 md:pb-28' : 'py-20 md:py-28'} relative border-b border-glg-gold/15 scroll-mt-20`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-xs uppercase font-mono tracking-eyebrow text-glg-emerald font-semibold mb-3 flex items-center gap-2">
              <Tag className="w-4 h-4" />
              <span>Offers &amp; Prices</span>
            </div>
            <Heading className={`${asPageTitle ? 'clamp-h1' : 'clamp-h2'} font-serif font-bold text-glg-text-primary tracking-tight`}>
              Four ways to get online, <br />
              <span className="font-semibold text-glg-gold">with the price up front.</span>
            </Heading>
          </div>
          <p className="max-w-md text-sm text-glg-text-secondary leading-relaxed">
            Each offer has a starting price and a launch date. Tell us about your business and you get a
            written quote in cedis within 24 hours.
          </p>
        </div>

        {/* Offer cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {SOFTWARE_OFFERS.map((offer) => (
            <div
              key={offer.id}
              id={`offer-${offer.id}`}
              className={`relative rounded-2xl glass-panel p-6 sm:p-7 shadow-editorial flex flex-col scroll-mt-28 transition-all duration-300 hover:border-glg-emerald/50 ${
                offer.featured ? 'border border-glg-gold/50 shadow-gold-glow' : ''
              }`}
            >
              {offer.featured && (
                <span className="absolute -top-3 left-6 text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-glg-gold text-glg-onaccent">
                  Most popular
                </span>
              )}

              <h3 className="font-serif font-bold text-xl text-glg-text-primary mb-1">{offer.name}</h3>
              <div className="text-xs font-mono uppercase tracking-wider text-glg-text-muted mb-4">
                {offer.bestFor}
              </div>

              <div className="mb-4">
                <div className="font-serif text-3xl font-black text-glg-gold">{offer.price}</div>
                <div className="text-xs font-mono text-glg-text-muted">{offer.priceNote}</div>
              </div>

              <div className="flex items-center gap-2 text-xs text-glg-emerald font-mono mb-4">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>{offer.timeline}</span>
              </div>

              <p className="text-sm text-glg-text-secondary leading-relaxed mb-6">{offer.line}</p>

              {isFull && (
                <div className="mb-6 pt-4 border-t border-glg-line/10">
                  <div className="text-xs font-mono uppercase tracking-wider text-glg-gold mb-3 font-semibold">
                    What you get
                  </div>
                  <ul className="space-y-2">
                    {offer.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-glg-text-secondary leading-relaxed">
                        <Check className="w-3.5 h-3.5 text-glg-emerald shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-5 space-y-3 text-xs leading-relaxed">
                    <div>
                      <dt className="font-semibold text-glg-text-primary">Who it&apos;s for</dt>
                      <dd className="text-glg-text-muted">{offer.whoItsFor}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-glg-text-primary">What we need from you</dt>
                      <dd className="text-glg-text-muted">{offer.needFromYou}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-glg-text-primary">Care plan</dt>
                      <dd className="text-glg-text-muted">{offer.carePlan}</dd>
                    </div>
                    {offer.builtBefore && (
                      <div>
                        <dt className="font-semibold text-glg-text-primary">Built before for</dt>
                        <dd className="text-glg-text-muted">{offer.builtBefore}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}

              <a
                href="#contact"
                onClick={() => selectOffer(offer.id)}
                className={`mt-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all hover:scale-[1.03] ${
                  offer.featured
                    ? 'bg-glg-emerald text-glg-onaccent hover:bg-glg-emerald-accent shadow-emerald-glow'
                    : 'bg-glg-line/5 text-glg-text-primary border border-glg-line/15 hover:border-glg-emerald/50'
                }`}
              >
                <span>{offer.button}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>

        {!isFull && (
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl glass-panel border border-glg-gold/30">
            <p className="text-sm text-glg-text-secondary">
              Care plans from <span className="font-semibold text-glg-gold">GH₵ 200 a month</span> keep your
              site online, safe and up to date.
            </p>
            <Link
              href={sw('/services')}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-glg-emerald hover:text-glg-text-primary transition-colors shrink-0"
            >
              <span>See what&apos;s included</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {isFull && (
          <>
            {/* Care plans */}
            <div id="care-plans" className="mt-20 scroll-mt-28">
              <div className="text-xs uppercase font-mono tracking-eyebrow text-glg-emerald font-semibold mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Monthly care plans</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-glg-text-primary mb-2">{CARE_PLANS_LINE}</h3>
              <p className="text-sm text-glg-text-muted mb-8">
                Billed monthly in advance. The yearly fee for your web address is paid separately.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {CARE_PLANS.map((plan) => (
                  <div key={plan.id} className="rounded-2xl glass-panel p-6 flex flex-col">
                    <h4 className="font-serif font-bold text-lg text-glg-text-primary mb-2">{plan.name}</h4>
                    <div className="mb-4">
                      <span className="font-serif text-2xl font-black text-glg-gold">{plan.price}</span>{' '}
                      <span className="text-xs font-mono text-glg-text-muted">{plan.priceNote}</span>
                    </div>
                    <p className="text-xs text-glg-text-secondary leading-relaxed mb-6">{plan.includes}</p>
                    <a
                      href="#contact"
                      onClick={() => selectOffer(plan.id)}
                      className="mt-auto inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-glg-emerald hover:text-glg-text-primary transition-colors"
                    >
                      <span>Choose a care plan</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* How it works */}
            <div id="how-it-works" className="mt-20 scroll-mt-28">
              <div className="text-xs uppercase font-mono tracking-eyebrow text-glg-emerald font-semibold mb-3 flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>How it works</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-glg-text-primary mb-8">
                From your first message to a live site in six steps.
              </h3>
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {HOW_IT_WORKS.map((step, i) => (
                  <li key={step.title} className="rounded-2xl glass-panel p-6">
                    <div className="font-mono text-xs font-bold text-glg-emerald mb-3">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="font-serif font-bold text-glg-text-primary mb-1">{step.title}</div>
                    <p className="text-xs text-glg-text-secondary leading-relaxed">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* FAQ */}
            <div id="faq" className="mt-20 scroll-mt-28 max-w-3xl">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-glg-text-primary mb-6">Questions owners ask</h3>
              <div className="divide-y divide-glg-line/10 border-y border-glg-line/10">
                {OFFERS_FAQ.map((item, i) => {
                  const open = openFaq === i;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(open ? null : i)}
                        aria-expanded={open}
                        className="w-full flex items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-glg-text-primary hover:text-glg-emerald transition-colors"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {open && (
                        <p className="pb-5 text-sm text-glg-text-secondary leading-relaxed">{item.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
