'use client';

import Link from 'next/link';
import SmoothScroll from '@/components/SmoothScroll';
import InteractiveBackground from '@/components/InteractiveBackground';
import SoftwareNavbar from '@/components/software/SoftwareNavbar';
import SoftwareServicesOnly from '@/components/software/SoftwareServicesOnly';
import OffersSection from '@/components/software/OffersSection';
import SoftwareEnquiry from '@/components/software/SoftwareEnquiry';
import SoftwareFooter from '@/components/software/SoftwareFooter';
import { ArrowLeft, Terminal } from 'lucide-react';

export default function SoftwareServicesClient() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-glg-bg text-glg-text-primary selection:bg-glg-gold selection:text-black">
        <InteractiveBackground />
        <SoftwareNavbar />

        <main className="relative z-10 pt-36 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb Header */}
            <div className="mb-10">
              <Link
                href="/software"
                className="inline-flex items-center gap-2 text-xs font-mono text-glg-emerald hover:text-white transition-colors mb-4"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Software Division Home</span>
              </Link>

              <div className="text-xs uppercase font-mono tracking-eyebrow text-glg-emerald font-semibold mb-2 flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                <span>Offers, Prices &amp; How We Work</span>
              </div>
              <h1 className="clamp-h1 font-serif font-black text-white tracking-tight leading-[0.95] mb-4">
                Websites &amp; Apps, <br />
                <span className="text-glg-gold italic font-normal">Priced Up Front.</span>
              </h1>
              <p className="max-w-2xl text-sm text-glg-text-secondary leading-relaxed">
                Four offers for businesses in Ghana, from a GH₵ 500 starter website to custom apps and payment systems. Each one comes with a launch date, a written quote and a care plan to keep it running.
              </p>
            </div>

          </div>

          {/* Offers, care plans, how it works and FAQ */}
          <OffersSection variant="full" />

          {/* Engineering areas behind the offers */}
          <SoftwareServicesOnly />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Direct Consultation */}
            <div className="mt-20">
              <SoftwareEnquiry />
            </div>
          </div>
        </main>

        <SoftwareFooter />
      </div>
    </SmoothScroll>
  );
}
