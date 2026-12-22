import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { AboutTeaser } from '@/components/about-teaser';
import { FactsStrip } from '@/components/facts-strip';
import { FeaturedWork } from '@/components/featured-work';
import { HomeHero } from '@/components/home-hero';
import { JsonLd } from '@/components/json-ld';
import { LabGrid } from '@/components/lab-grid';
import { ProcessSection } from '@/components/process-section';
import { toLocale, type LocalePageProps } from '@/lib/locale';
import {
  buildCanonicalAlternates,
  buildPersonSchema,
  buildWebsiteSchema,
} from '@/lib/seo';

/* The title and description come from the layout. */
export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  return { alternates: buildCanonicalAlternates(locale, '/') };
}

export default async function HomePage({ params }: LocalePageProps) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);

  return (
    <>
      <HomeHero />
      <FactsStrip />
      <FeaturedWork />
      <ProcessSection />
      <AboutTeaser />
      <LabGrid />
      <JsonLd data={[buildPersonSchema(locale), buildWebsiteSchema()]} />
    </>
  );
}
