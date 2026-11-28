import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import type { LocaleCode } from '@/config';
import {
  buildCanonicalAlternates,
  buildPersonSchema,
  buildWebsiteSchema,
} from '@/lib/seo';
import { HomeHero } from '@/components/home-hero';
import { ProofStrip } from '@/components/proof-strip';
import { ServicesBento } from '@/components/services-bento';
import { FeaturedWork } from '@/components/featured-work';
import { ProcessSection } from '@/components/process-section';
import { PackagesTeaser } from '@/components/packages-teaser';
import { AboutTeaser } from '@/components/about-teaser';
import { LabGrid } from '@/components/lab-grid';
import { FaqSection } from '@/components/faq-section';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';
  const tMeta = await getTranslations({
    locale: resolvedLocale,
    namespace: 'meta',
  });

  return {
    title: tMeta('homeTitle'),
    description: tMeta('siteDescription'),
    alternates: buildCanonicalAlternates(resolvedLocale, '/'),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';

  setRequestLocale(resolvedLocale);

  const structuredData = [
    buildPersonSchema(resolvedLocale),
    buildWebsiteSchema(),
  ];

  return (
    <>
      <HomeHero />
      <ProofStrip />
      <ServicesBento />
      <FeaturedWork />
      <ProcessSection />
      <PackagesTeaser />
      <AboutTeaser />
      <LabGrid />
      <FaqSection />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
