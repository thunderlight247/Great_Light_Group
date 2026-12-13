import type { Metadata } from 'next';
import { swUrl } from '@/lib/routes';
import SoftwarePageClient from '@/components/software/SoftwarePageClient';
import { getReviewsAtBuild } from '@/lib/reviews';

export const metadata: Metadata = {
  title: 'Software & Technology Division',
  description:
    'Websites, booking systems and apps for businesses in Ghana. Starter websites from GH₵ 500, WhatsApp booking websites, Mobile Money deposits and custom apps built with Next.js, Go and Flutter.',
  alternates: {
    canonical: swUrl(),
  },
  openGraph: {
    title: 'Software & Technology Division | Great Light Group',
    description:
      'Engineered software solutions, distributed Go backends, Next.js web applications, and mobile engineering.',
    url: swUrl(),
    type: 'website',
    images: [
      {
        url: '/brand/logo.jpeg',
        width: 1024,
        height: 1024,
        alt: 'Great Light Group Software Division',
      },
    ],
  },
};

export default async function SoftwarePage() {
  const reviews = await getReviewsAtBuild('software');
  return <SoftwarePageClient reviews={reviews} />;
}
