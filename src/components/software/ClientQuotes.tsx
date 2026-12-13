'use client';

import Link from 'next/link';
import { ArrowRight, MapPin, Quote, Star } from 'lucide-react';
import type { ClientReview } from '@/data/reviewsData';
import { sw } from '@/lib/routes';

/**
 * Shows up to three real client reviews from the reviews API (fetched at build time).
 * Renders nothing when there are no reviews, so the page never shows invented quotes.
 */
export default function ClientQuotes({ reviews }: { reviews: ClientReview[] }) {
  const shown = reviews.filter((r) => r.comment.trim().length > 0).slice(0, 3);
  if (shown.length === 0) return null;

  return (
    <section id="client-reviews" className="py-20 md:py-28 relative border-b border-glg-gold/15 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <h2 className="clamp-h2 font-serif font-bold text-glg-text-primary tracking-tight">
            What our clients say
          </h2>
          <Link
            href={sw('/reviews')}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-glg-emerald hover:text-glg-text-primary transition-colors"
          >
            <span>Read all reviews</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {shown.map((r) => (
            <figure key={r.id} className="rounded-2xl glass-panel p-6 sm:p-7 flex flex-col">
              <Quote className="w-6 h-6 text-glg-gold mb-4" />
              <div className="flex items-center gap-1 mb-3" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < r.rating ? 'fill-current text-glg-gold' : 'text-glg-line/20'}`}
                  />
                ))}
              </div>
              <blockquote className="text-sm text-glg-text-secondary leading-relaxed mb-6">
                &ldquo;{r.comment}&rdquo;
              </blockquote>
              <figcaption className="mt-auto pt-4 border-t border-glg-line/10 text-xs">
                <div className="font-semibold text-glg-text-primary">{r.name}</div>
                <div className="flex items-center gap-1.5 text-glg-text-muted mt-1">
                  <MapPin className="w-3 h-3" />
                  <span>{r.city}</span>
                  {r.projectType && <span>· {r.projectType}</span>}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
