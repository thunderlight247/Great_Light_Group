import type { Metadata } from 'next';
import { swUrl } from '@/lib/routes';
import SoftwareServicesClient from '@/components/software/SoftwareServicesClient';

export const metadata: Metadata = {
  title: 'Website & App Offers and Prices',
  description:
    'Websites for Ghanaian businesses from GH₵ 500: starter websites, WhatsApp booking websites, Mobile Money deposits and custom apps, with care plans from GH₵ 200 a month.',
  alternates: {
    canonical: swUrl('/services'),
  },
  openGraph: {
    title: 'Website & App Offers and Prices | Great Light Group',
    description:
      'Starter websites from GH₵ 500, booking websites, Mobile Money deposits and custom apps, each with a launch date and a written quote.',
    url: swUrl('/services'),
    type: 'website',
  },
};

export default function SoftwareServicesPage() {
  return <SoftwareServicesClient />;
}
