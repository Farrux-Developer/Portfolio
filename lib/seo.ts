import type { Metadata } from 'next';
import { siteConfig, type LocaleCode, type WorkCaseStudy } from '@/config';
import { getCanonicalSiteUrl } from '@/lib/env';

export function buildLocalizedPath(locale: LocaleCode, path: string): string {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') {
    return clean || '/';
  }
  return `/${locale}${clean}`;
}

export function buildCanonicalAlternates(
  locale: LocaleCode,
  path: string
): Metadata['alternates'] {
  const baseUrl = getCanonicalSiteUrl();
  const enPath = buildLocalizedPath('en', path);
  const ruPath = buildLocalizedPath('ru', path);
  const uzPath = buildLocalizedPath('uz', path);

  return {
    canonical: `${baseUrl}${buildLocalizedPath(locale, path)}`,
    languages: {
      en: `${baseUrl}${enPath}`,
      ru: `${baseUrl}${ruPath}`,
      uz: `${baseUrl}${uzPath}`,
      'x-default': `${baseUrl}${enPath}`,
    },
  };
}

export function buildPersonSchema(locale: LocaleCode) {
  const baseUrl = getCanonicalSiteUrl();
  const name =
    locale === 'ru'
      ? siteConfig.owner.nameRu
      : locale === 'uz'
        ? siteConfig.owner.nameUz
        : siteConfig.owner.nameEn;

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${baseUrl}/#person`,
    name,
    alternateName: [siteConfig.owner.nameEn, siteConfig.owner.githubUsername],
    url: baseUrl,
    email: siteConfig.owner.email,
    jobTitle: 'Full-Stack Web Developer & Architect',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tashkent',
      addressCountry: 'UZ',
    },
    knowsAbout: siteConfig.techMarquee,
    sameAs: [
      siteConfig.socials.github,
      siteConfig.socials.linkedin,
      siteConfig.socials.telegramDm,
      siteConfig.socials.telegramChannel,
      siteConfig.socials.youtube,
    ],
  };
}

export function buildWebsiteSchema() {
  const baseUrl = getCanonicalSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: `${siteConfig.owner.shortBrand} — ${siteConfig.owner.nameEn}`,
    url: baseUrl,
    inLanguage: ['en', 'ru', 'uz'],
    publisher: {
      '@id': `${baseUrl}/#person`,
    },
  };
}

export function buildServiceSchema(params: {
  locale: LocaleCode;
  slug: string;
  name: string;
  description: string;
}) {
  const baseUrl = getCanonicalSiteUrl();
  const url = `${baseUrl}${buildLocalizedPath(params.locale, `/services/${params.slug}`)}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    description: params.description,
    url,
    provider: {
      '@id': `${baseUrl}/#person`,
    },
    areaServed: ['UZ', 'Worldwide'],
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${baseUrl}${buildLocalizedPath(params.locale, `/order?type=${params.slug}`)}`,
    },
  };
}

export function buildWorkCaseSchema(params: {
  locale: LocaleCode;
  project: WorkCaseStudy;
  description: string;
}) {
  const baseUrl = getCanonicalSiteUrl();
  const url = `${baseUrl}${buildLocalizedPath(params.locale, `/work/${params.project.slug}`)}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: params.project.title,
    description: params.description,
    url,
    codeRepository: params.project.githubUrl,
    programmingLanguage: params.project.techStack,
    author: {
      '@id': `${baseUrl}/#person`,
    },
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[],
  locale: LocaleCode
) {
  const baseUrl = getCanonicalSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${buildLocalizedPath(locale, item.path)}`,
    })),
  };
}

export function buildFaqSchema(items: readonly { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
