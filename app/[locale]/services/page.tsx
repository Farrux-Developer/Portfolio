import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FaqSection } from '@/components/faq-section';
import { JsonLd } from '@/components/json-ld';
import { PackagesTeaser } from '@/components/packages-teaser';
import { ServicesGrid } from '@/components/services-grid';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { toLocale, type LocalePageProps } from '@/lib/locale';
import { richText } from '@/lib/rich-text';
import { buildBreadcrumbSchema, buildCanonicalAlternates } from '@/lib/seo';

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    title: t('servicesTitle'),
    description: t('servicesDescription'),
    alternates: buildCanonicalAlternates(locale, '/services'),
  };
}

export default async function ServicesPage({ params }: LocalePageProps) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations('services');
  const tNav = await getTranslations('nav');
  const tFooter = await getTranslations('footer');

  return (
    <>
      <PageHeader title={t.rich('heading', richText)} lead={t('subheading')} />
      <Section tone="sheet" className="pt-12 sm:pt-16">
        <ServicesGrid />
      </Section>
      <PackagesTeaser />
      <FaqSection />
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: tFooter('home'), path: '/' },
            { name: tNav('services'), path: '/services' },
          ],
          locale
        )}
      />
    </>
  );
}
