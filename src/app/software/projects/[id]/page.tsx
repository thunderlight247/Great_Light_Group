import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SOFTWARE_PROJECTS, SoftwareProject } from '@/data/portfolioData';
import SoftwareProjectDetailClient from '@/components/software/SoftwareProjectDetailClient';
import { swUrl, assetUrl, GATEWAY_SITE_URL } from '@/lib/routes';

interface Props {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return SOFTWARE_PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = SOFTWARE_PROJECTS.find((p) => p.id === params.id);

  if (!project) {
    return {
      title: 'Project Not Found | Great Light Group',
    };
  }

  const pageUrl = swUrl(`/projects/${project.id}`);
  const imageUrl = assetUrl(project.image);

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${project.title} | Great Light Group Software Engineering`,
      description: project.description,
      url: pageUrl,
      type: 'article',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${project.title} Architectural Showcase`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Great Light Group`,
      description: project.description,
      images: [imageUrl],
    },
    keywords: [
      project.title,
      project.subtitle,
      project.category,
      ...project.techStack,
      'Great Light Group',
      'Software Architecture Ghana',
    ],
  };
}

export default function SoftwareProjectDetailPage({ params }: Props) {
  const project = SOFTWARE_PROJECTS.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  // Schema.org structured data for Google Search Console
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    headline: project.subtitle,
    description: project.description,
    applicationCategory: project.category,
    operatingSystem: 'Web, Cloud, Cross-Platform',
    author: {
      '@type': 'Organization',
      name: 'Great Light Group',
      url: GATEWAY_SITE_URL,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    url: swUrl(`/projects/${project.id}`),
    image: assetUrl(project.image),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SoftwareProjectDetailClient project={project} allProjects={SOFTWARE_PROJECTS} />
    </>
  );
}
