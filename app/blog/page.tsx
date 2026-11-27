import type { Metadata } from 'next';
import { siteConfig } from '@/config';
import { getAllBlogPosts } from '@/lib/blog';
import { BlogListView } from '@/components/localized-pages';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Technical essays on Next.js App Router performance, React 19 state architecture, and type-safe TypeScript systems by Farrux.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: `Engineering Notes · ${siteConfig.name}`,
    description:
      'Field notes on frontend architecture, PostgreSQL performance, and web productivity systems.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Engineering Notes · ${siteConfig.name}`,
    description:
      'Technical essays on Next.js App Router, React 19, and TypeScript systems.',
  },
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: `Engineering Notes · ${siteConfig.name}`,
      url: `${baseUrl}/blog`,
      author: {
        '@type': 'Person',
        name: siteConfig.name,
        url: baseUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${baseUrl}/blog` },
      ],
    },
  ];

  return (
    <>
      <BlogListView posts={posts} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
