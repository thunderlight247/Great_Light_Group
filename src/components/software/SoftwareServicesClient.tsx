'use client';

import Link from 'next/link';
import { ArrowRight, Terminal } from 'lucide-react';
import SmoothScroll from '@/components/SmoothScroll';
import SoftwareNavbar from '@/components/software/SoftwareNavbar';
import OffersSection from '@/components/software/OffersSection';
import SoftwareEnquiry from '@/components/software/SoftwareEnquiry';
import SoftwareFooter from '@/components/software/SoftwareFooter';
import MobileActionBar from '@/components/software/MobileActionBar';
import { SW_ROUTES } from '@/lib/routes';

export default function SoftwareServicesClient() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-glg-bg text-glg-text-primary selection:bg-glg-gold selection:text-glg-onaccent">
        <SoftwareNavbar />

        <main className="relative z-10 pb-20">
          {/* Offers, care plans, how it works and FAQ (its heading is this page's h1) */}
          <OffersSection variant="full" asPageTitle />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Technical detail lives on the developer page */}
            <div className="mt-16 theme-dev theme-section rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-glg-emerald/15 text-glg-emerald">
                  <Terminal className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-glg-text-primary">Want the technical details?</h2>
                  <p className="mt-1 max-w-xl text-sm text-glg-text-secondary leading-relaxed">
                    Our stack, how we handle payments and bookings, and the code behind each project are on the developer page.
                  </p>
                </div>
              </div>
              <Link href={SW_ROUTES.developers} className="sw-btn sw-btn-ghost shrink-0">
                For developers
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Direct Consultation */}
            <div className="mt-20">
              <SoftwareEnquiry />
            </div>
          </div>
        </main>

        <SoftwareFooter />
        <MobileActionBar />
      </div>
    </SmoothScroll>
  );
}
