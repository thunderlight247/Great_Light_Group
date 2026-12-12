'use client';

import Link from 'next/link';
import SmoothScroll from '@/components/SmoothScroll';
import InteractiveBackground from '@/components/InteractiveBackground';
import SoftwareNavbar from '@/components/software/SoftwareNavbar';
import ReviewsManager from '@/components/reviews/ReviewsManager';
import SoftwareFooter from '@/components/software/SoftwareFooter';
import { ArrowLeft, Terminal } from 'lucide-react';
import type { ClientReview } from '@/data/reviewsData';

export default function SoftwareReviewsClient({ initialReviews = [] }: { initialReviews?: ClientReview[] }) {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-glg-bg text-glg-text-primary selection:bg-glg-gold selection:text-black">
        {/* Particle backdrop */}
        <InteractiveBackground />

        {/* Dedicated Software Navigation */}
        <SoftwareNavbar />

        <main className="relative z-10 pt-36 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb Header */}
            <div className="mb-12">
              <Link
                href="/software"
                className="inline-flex items-center gap-2 text-xs font-mono text-glg-emerald hover:text-white transition-colors mb-4"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Software Division Home</span>
              </Link>

              <div className="text-xs uppercase font-mono tracking-eyebrow text-glg-emerald font-semibold mb-2 flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                <span>Client Reviews</span>
              </div>
              <h1 className="clamp-h1 font-serif font-black text-white tracking-tight leading-[0.95] mb-4">
                Client Reviews &amp; <br />
                <span className="text-glg-gold italic font-normal">
                  What Our Clients Say.
                </span>
              </h1>
              <p className="max-w-2xl text-sm text-glg-text-secondary leading-relaxed">
                Reviews written by the schools, businesses and churches we have built websites, apps and systems for.
              </p>
            </div>

            {/* Interactive Reviews Feed & Submission System */}
            <ReviewsManager division="software" initialReviews={initialReviews} />
          </div>
        </main>

        <SoftwareFooter />
      </div>
    </SmoothScroll>
  );
}
