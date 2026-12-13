import type { Metadata } from 'next';
import ReviewsAdmin from '@/components/reviews/ReviewsAdmin';

export const metadata: Metadata = {
  title: 'Review Approvals',
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminReviewsPage() {
  return <ReviewsAdmin />;
}
