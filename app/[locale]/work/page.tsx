import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { JsonLd } from '@/components/json-ld';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { WorkCatalog } from '@/components/work-catalog';
import { toLocale, type LocalePageProps } from '@/lib/locale';
import { richText } from '@/lib/rich-text';
import { buildBreadcrumbSchema, buildCanonicalAlternates } from '@/lib/seo';

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    title: t('workTitle'),
    description: t('workDescription'),
    alternates: buildCanonicalAlternates(locale, '/work'),
  };
}

export default async function WorkPage({ params }: LocalePageProps) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations('work');
  const tNav = await getTranslations('nav');
  const tFooter = await getTranslations('footer');

  return (
    <>
      <PageHeader
        title={t.rich('catalogHeading', richText)}
        lead={t('catalogLead')}
      />
      <Section tone="sheet" className="pt-12 pb-28 sm:pt-16 sm:pb-36">
        <WorkCatalog />
      </Section>
      <JsonLd
        data={buildBreadcrumbSchema(
          [
            { name: tFooter('home'), path: '/' },
            { name: tNav('work'), path: '/work' },
          ],
          locale
        )}
      />
    </>
  );
}
