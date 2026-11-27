import type { Metadata } from 'next';
import { pickLocale, siteConfig } from '@/config';
import { AboutView } from '@/components/localized-pages';

export const metadata: Metadata = {
  title: 'About',
  description: pickLocale(siteConfig.about.headline, 'us'),
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: `About · ${siteConfig.name}`,
    description: pickLocale(siteConfig.about.headline, 'us'),
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: `About · ${siteConfig.name}`,
    description: pickLocale(siteConfig.about.headline, 'us'),
  },
};

export default function AboutPage() {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: `About ${siteConfig.name}`,
      url: `${baseUrl}/about`,
      mainEntity: {
        '@type': 'Person',
        name: siteConfig.name,
        alternateName: siteConfig.githubUsername,
        url: baseUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${baseUrl}/about` },
      ],
    },
  ];

  return (
    <>
      <AboutView />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
