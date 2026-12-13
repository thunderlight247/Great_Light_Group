'use client';

import SmoothScroll from '@/components/SmoothScroll';
import SoftwareNavbar from '@/components/software/SoftwareNavbar';
import SoftwareHero from '@/components/software/SoftwareHero';
import ClientSitesGallery from '@/components/software/ClientSitesGallery';
import OffersSection from '@/components/software/OffersSection';
import HowItWorks from '@/components/software/HowItWorks';
import ClientQuotes from '@/components/software/ClientQuotes';
import DevelopersTeaser from '@/components/software/DevelopersTeaser';
import SoftwareEnquiry from '@/components/software/SoftwareEnquiry';
import SoftwareFooter from '@/components/software/SoftwareFooter';
import MobileActionBar from '@/components/software/MobileActionBar';
import type { ClientReview } from '@/data/reviewsData';

/**
 * The software home page, written for business owners first: what we do, proof (live client
 * sites), prices, how it works, reviews, then contact. Developers get one band and their own page.
 */
export default function SoftwarePageClient({ reviews = [] }: { reviews?: ClientReview[] }) {
  return (
    <SmoothScroll>
      <SoftwareNavbar />
      <main id="main" className="relative">
        <SoftwareHero />
        <ClientSitesGallery />
        <OffersSection variant="summary" />
        <HowItWorks />
        <ClientQuotes reviews={reviews} />
        <DevelopersTeaser />
        <SoftwareEnquiry />
      </main>
      <SoftwareFooter />
      <MobileActionBar />
    </SmoothScroll>
  );
}
