import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import type { LocaleCode } from '@/config';
import { buildBreadcrumbSchema, buildCanonicalAlternates } from '@/lib/seo';
import { ServicesBento } from '@/components/services-bento';
import { PackagesTeaser } from '@/components/packages-teaser';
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
    title: tMeta('servicesTitle'),
    description: tMeta('servicesDescription'),
    alternates: buildCanonicalAlternates(resolvedLocale, '/services'),
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';

  setRequestLocale(resolvedLocale);
  const t = await getTranslations('services');

  const breadcrumb = buildBreadcrumbSchema(
    [
      { name: 'Home', path: '/' },
      { name: t('kicker'), path: '/services' },
    ],
    resolvedLocale
  );

  return (
    <>
      <ServicesBento headingAs="h1" />
      <PackagesTeaser />
      <FaqSection />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}
