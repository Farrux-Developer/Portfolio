import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pickLocale, siteConfig } from '@/config';
import { getAdjacentProjects, getProjectBySlug } from '@/lib/portfolio';
import { CaseStudyView } from '@/components/localized-pages';

export function generateStaticParams() {
  return siteConfig.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(siteConfig.projects, slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  const subtitle = pickLocale(project.subtitle, 'us');
  const summary = pickLocale(project.summary, 'us');

  return {
    title: `${project.title} — ${subtitle}`,
    description: summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} · ${siteConfig.name}`,
      description: summary,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} · ${siteConfig.name}`,
      description: summary,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(siteConfig.projects, slug);

  if (!project) {
    notFound();
  }

  const { next } = getAdjacentProjects(siteConfig.projects, project.slug);
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: project.title,
      description: pickLocale(project.summary, 'us'),
      url: `${baseUrl}/projects/${project.slug}`,
      codeRepository: project.githubUrl,
      programmingLanguage: project.techStack,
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
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${baseUrl}/projects` },
        {
          '@type': 'ListItem',
          position: 3,
          name: project.title,
          item: `${baseUrl}/projects/${project.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <CaseStudyView project={project} nextProject={next} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
