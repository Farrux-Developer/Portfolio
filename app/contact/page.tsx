import type { Metadata } from 'next';
import { siteConfig } from '@/config';
import { ContactView } from '@/components/localized-pages';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Farrux for full-stack web architecture, Next.js product launches, or senior frontend engineering collaboration.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: `Contact · ${siteConfig.name}`,
    description:
      'Start a project or technical discussion with Farrux — Full-Stack Web Architect.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Contact · ${siteConfig.name}`,
    description:
      'Start a project or technical discussion with Farrux.',
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ spec?: string }>;
}) {
  const { spec } = await searchParams;
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: `Contact ${siteConfig.name}`,
      url: `${baseUrl}/contact`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: `${baseUrl}/contact` },
      ],
    },
  ];

  return (
    <>
      <ContactView initialSpec={typeof spec === 'string' ? spec : ''} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
