import type { Metadata, Viewport } from 'next';
import { swUrl } from '@/lib/routes';
import DevelopersPageClient from '@/components/software/DevelopersPageClient';

export const metadata: Metadata = {
  title: 'For Developers: Stack and How We Build',
  description:
    'How Great Light Group builds software: Next.js and TypeScript on the web, Go and PostgreSQL on the server, Flutter for mobile, with the systems we have built and links to their code.',
  alternates: {
    canonical: swUrl('/developers'),
  },
  openGraph: {
    title: 'For Developers | Great Light Group Software',
    description: 'Our stack, how we build and every system we have built, by technology.',
    url: swUrl('/developers'),
    type: 'website',
    images: [{ url: '/brand/logo.jpeg', width: 1024, height: 1024, alt: 'Great Light Group' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#0c1410',
};

export default function DevelopersPage() {
  return <DevelopersPageClient />;
}
