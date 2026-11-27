import type { Metadata } from 'next';
import { siteConfig } from '@/config';
import { ProjectsCatalogView } from '@/components/localized-pages';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected full-stack platforms, frontend architecture systems, and developer tools by Farrux — featuring UMOMAX, KINORA, RepoAudit, and Play-Learn.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: `Projects · ${siteConfig.name}`,
    description:
      'Explore production case studies including UMOMAX, KINORA, RepoAudit, and Play-Learn.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Projects · ${siteConfig.name}`,
    description:
      'Production case studies including UMOMAX, KINORA, RepoAudit, and Play-Learn by Farrux.',
  },
};

export default function ProjectsPage() {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Projects · ${siteConfig.name}`,
      url: `${baseUrl}/projects`,
      hasPart: siteConfig.projects.map((p) => ({
        '@type': 'SoftwareSourceCode',
        name: p.title,
        url: `${baseUrl}/projects/${p.slug}`,
        codeRepository: p.githubUrl,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${baseUrl}/projects` },
      ],
    },
  ];

  return (
    <>
      <ProjectsCatalogView projects={siteConfig.projects} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
