import type { Metadata } from 'next';
import { Download } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ExperienceList } from '@/components/experience-list';
import { JsonLd } from '@/components/json-ld';
import { ButtonLink } from '@/components/ui/button';
import { MovingIcon } from '@/components/ui/moving-icon';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { siteConfig } from '@/config';
import { toLocale, type LocalePageProps } from '@/lib/locale';
import { richText } from '@/lib/rich-text';
import {
  buildBreadcrumbSchema,
  buildCanonicalAlternates,
  buildPersonSchema,
} from '@/lib/seo';

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    title: t('aboutTitle'),
    description: t('aboutDescription'),
    alternates: buildCanonicalAlternates(locale, '/about'),
  };
}

export default async function AboutPage({ params }: LocalePageProps) {
  const locale = toLocale((await params).locale);
  setRequestLocale(locale);
  const t = await getTranslations('about');
  const tNav = await getTranslations('nav');
  const tFooter = await getTranslations('footer');
  const tHero = await getTranslations('hero');

  const details = t.raw('details') as { label: string; text: string }[];

  return (
    <>
      <PageHeader
        title={t.rich('heading', {
          ...richText,
          name: siteConfig.owner.name[locale],
        })}
        lead={t('lead')}
      >
        <ButtonLink href={siteConfig.owner.resumeUrl} size="lg">
          {t('downloadCv')}
          <MovingIcon icon={Download} to="down" />
        </ButtonLink>
        <ButtonLink href="#contact" variant="secondary" size="lg">
          {tHero('contact')}
        </ButtonLink>
      </PageHeader>

      <Section tone="sheet" className="pb-28 sm:pb-36">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ExperienceList headingAs="h2" />
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-base font-semibold text-soft">
              {t('focusTitle')}
            </h2>
            <dl className="mt-5">
              {details.map(({ label, text }) => (
                <div
                  key={label}
                  className="border-t border-line-strong py-7 last:border-b"
                >
                  <dt className="font-bold text-ink">{label}</dt>
                  <dd className="mt-2 leading-relaxed text-soft">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <JsonLd
        data={[
          buildPersonSchema(locale),
          buildBreadcrumbSchema(
            [
              { name: tFooter('home'), path: '/' },
              { name: tNav('about'), path: '/about' },
            ],
            locale
          ),
        ]}
      />
    </>
  );
}
