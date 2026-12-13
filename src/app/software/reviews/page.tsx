import type { Metadata } from 'next';
import { swUrl } from '@/lib/routes';
import SoftwareReviewsClient from '@/components/software/SoftwareReviewsClient';
import { getReviewsAtBuild } from '@/lib/reviews';

export const metadata: Metadata = {
  title: 'Software Client Reviews',
  description:
    'Reviews from schools, businesses and churches that had websites, apps and systems built by Great Light Group.',
  alternates: {
    canonical: swUrl('/reviews'),
  },
  openGraph: {
    title: 'Software Client Reviews | Great Light Group',
    description:
      'Verified engineering reviews and client commendations for Great Light Group software delivery.',
    url: swUrl('/reviews'),
    type: 'website',
  },
};

export default async function SoftwareReviewsPage() {
  const initialReviews = await getReviewsAtBuild('software');
  return <SoftwareReviewsClient initialReviews={initialReviews} />;
}
