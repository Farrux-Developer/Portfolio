import type { MetadataRoute } from 'next';
import { siteConfig, type LocaleCode } from '@/config';
import { getCanonicalSiteUrl } from '@/lib/env';
import { buildLocalizedPath } from '@/lib/seo';

const LOCALES: readonly LocaleCode[] = ['en', 'ru', 'uz'];

function makeLocalizedEntries(
  path: string,
  priority: number,
  changeFrequency: 'weekly' | 'monthly' | 'yearly'
): MetadataRoute.Sitemap {
  const baseUrl = getCanonicalSiteUrl();
  const languages = Object.fromEntries(
    LOCALES.map((loc) => [loc, `${baseUrl}${buildLocalizedPath(loc, path)}`])
  );

  return LOCALES.map((loc) => ({
    url: `${baseUrl}${buildLocalizedPath(loc, path)}`,
    lastModified: new Date('2026-11-28'),
    changeFrequency,
    priority: loc === 'en' ? priority : Number((priority * 0.95).toFixed(2)),
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    ...makeLocalizedEntries('/', 1.0, 'weekly'),
    ...makeLocalizedEntries('/work', 0.9, 'monthly'),
    ...makeLocalizedEntries('/services', 0.9, 'monthly'),
    ...makeLocalizedEntries('/order', 0.95, 'monthly'),
    ...makeLocalizedEntries('/about', 0.8, 'monthly'),
    ...makeLocalizedEntries('/privacy', 0.3, 'yearly'),
  ];

  const workPages = siteConfig.work.flatMap((item) =>
    makeLocalizedEntries(`/work/${item.slug}`, 0.85, 'monthly')
  );

  const servicePages = siteConfig.services.flatMap((svc) =>
    makeLocalizedEntries(`/services/${svc.slug}`, 0.85, 'monthly')
  );

  return [...staticPages, ...workPages, ...servicePages];
}
