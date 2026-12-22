import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { toLocale, type LocalePageProps } from '@/lib/locale';
import { buildCanonicalAlternates } from '@/lib/seo';

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    title: t('privacyTitle'),
    description: t('privacyDescription'),
    alternates: buildCanonicalAlternates(locale, '/privacy'),
  };
}

export default async function PrivacyPage({ params }: LocalePageProps) {
  setRequestLocale(toLocale((await params).locale));
  const t = await getTranslations('privacy');
  const sections = t.raw('sections') as { title: string; body: string }[];

  return (
    <>
      <PageHeader title={t('heading')} lead={t('updated')} />
      <Section tone="sheet" className="pb-28 sm:pb-36">
        <div className="max-w-3xl">
          {sections.map((section) => (
            <section
              key={section.title}
              className="border-t border-line-strong py-8 last:border-b"
            >
              <h2 className="text-heading font-bold text-ink">{section.title}</h2>
              <p className="mt-3 leading-relaxed text-soft">{section.body}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
