import type { ClientReview } from '@/data/reviewsData';

export const REVIEWS_API_URL =
  process.env.NEXT_PUBLIC_REVIEWS_API_URL ||
  'https://glg-reviews-api.greatlightgroup247.workers.dev';

/**
 * Fetches reviews at build time so they are written into the static HTML.
 * Visitors (and Google) see real reviews straight away instead of "Loading reviews…";
 * the page still refreshes the list in the browser. Returns [] if the API can't be reached.
 */
export async function getReviewsAtBuild(division: 'software' | 'media'): Promise<ClientReview[]> {
  try {
    const res = await fetch(`${REVIEWS_API_URL}/reviews?division=${division}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data?.reviews)) return [];
    return (data.reviews as Array<Partial<ClientReview> & { division?: string }>).map((r) => ({
      id: String(r.id),
      category: division,
      name: String(r.name ?? ''),
      city: String(r.city ?? ''),
      projectType: String(r.projectType ?? ''),
      rating: Number(r.rating ?? 0),
      comment: String(r.comment ?? ''),
      date: String(r.date ?? ''),
      verified: Boolean(r.verified),
      helpfulCount: Number(r.helpfulCount ?? 0),
      highlightTag: r.highlightTag ?? undefined,
    }));
  } catch {
    return [];
  }
}
