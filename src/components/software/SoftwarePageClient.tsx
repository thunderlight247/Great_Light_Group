'use client';

import { useState } from 'react';
import SmoothScroll from '@/components/SmoothScroll';
import InteractiveBackground from '@/components/InteractiveBackground';
import SoftwareNavbar from '@/components/software/SoftwareNavbar';
import SoftwareHero from '@/components/software/SoftwareHero';
import TickerBanner from '@/components/TickerBanner';
import PinnedShowcase from '@/components/PinnedShowcase';
import SoftwareSection from '@/components/SoftwareSection';
import TechSkillsSection from '@/components/TechSkillsSection';
import OffersSection from '@/components/software/OffersSection';
import StorySection from '@/components/StorySection';
import SoftwareEnquiry from '@/components/software/SoftwareEnquiry';
import SoftwareFooter from '@/components/software/SoftwareFooter';
import LivePreviewModal from '@/components/LivePreviewModal';
import { SoftwareProject } from '@/data/portfolioData';
import type { ClientReview } from '@/data/reviewsData';
import ClientQuotes from '@/components/software/ClientQuotes';
import ClientSitesGallery from '@/components/software/ClientSitesGallery';

export default function SoftwarePageClient({ reviews = [] }: { reviews?: ClientReview[] }) {
  const [previewProject, setPreviewProject] = useState<SoftwareProject | null>(null);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-glg-bg text-glg-text-primary selection:bg-glg-gold selection:text-black">
        {/* Interactive React Bits particle constellation */}
        <InteractiveBackground />

        {/* Dedicated Software Navigation */}
        <SoftwareNavbar />

        {/* Main Content Area */}
        <main className="relative z-10 flex-1">
          {/* Hero Section */}
          <SoftwareHero />

          {/* Capabilities Ticker */}
          <TickerBanner />

          {/* GSAP ScrollTrigger Pinned Benchmark */}
          <div id="showcase">
            <PinnedShowcase />
          </div>

          {/* Software Section with Parallax Cards */}
          <SoftwareSection onOpenLivePreview={(proj) => setPreviewProject(proj)} />

          {/* Live client websites with real screenshots */}
          <ClientSitesGallery />

          {/* Technical Skills & Language Stack */}
          <TechSkillsSection />

          {/* Offers & prices (short version; full details on /software/services) */}
          <OffersSection variant="summary" />

          {/* Real client reviews (hidden when there are none) */}
          <ClientQuotes reviews={reviews} />

          {/* Dual Discipline Story */}
          <StorySection />

          {/* Commission Scoping & Technical Enquiry */}
          <SoftwareEnquiry />
        </main>

        {/* Dedicated Software Footer */}
        <SoftwareFooter />

        {/* Live Project Interactive Sandbox Modal */}
        <LivePreviewModal
          project={previewProject}
          onClose={() => setPreviewProject(null)}
        />
      </div>
    </SmoothScroll>
  );
}
