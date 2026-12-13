import { MetadataRoute } from 'next';
import { SOFTWARE_PROJECTS } from '@/data/portfolioData';
import { SITE_DIVISION, GATEWAY_SITE_URL, swUrl, mediaUrl } from '@/lib/routes';

type Entry = MetadataRoute.Sitemap[number];

/**
 * Each site lists only its own pages: the gateway lists the front door, the software
 * site its pages and case studies, the media site its pages. The single "all" build
 * (today's site) lists everything, as before.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (url: string, priority: number): Entry => ({
    url,
    lastModified,
    changeFrequency: 'weekly',
    priority,
  });

  const gatewayPages: MetadataRoute.Sitemap = [page(GATEWAY_SITE_URL, 1.0)];

  const mediaPages: MetadataRoute.Sitemap = [
    page(mediaUrl(), 0.9),
    page(mediaUrl('/services'), 0.8),
    page(mediaUrl('/reviews'), 0.8),
  ];

  const softwarePages: MetadataRoute.Sitemap = [
    page(swUrl(), 0.9),
    page(swUrl('/projects'), 0.95),
    page(swUrl('/services'), 0.8),
    page(swUrl('/reviews'), 0.8),
    page(swUrl('/developers'), 0.8),
    // Case studies
    ...SOFTWARE_PROJECTS.map((project) =>
      page(swUrl(`/projects/${project.id}`), project.featured ? 0.85 : 0.75)
    ),
  ];

  switch (SITE_DIVISION) {
    case 'software':
      return softwarePages;
    case 'media':
      return mediaPages;
    case 'gateway':
      return gatewayPages;
    default:
      return [...gatewayPages, ...mediaPages, ...softwarePages];
  }
}
