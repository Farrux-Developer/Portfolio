import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { addressOf, DesktopFrame, Screenshot } from '@/components/draft/screens';
import { JsonLd } from '@/components/json-ld';
import { ButtonLink } from '@/components/ui/button';
import { MovingIcon } from '@/components/ui/moving-icon';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { getServiceConfigBySlug, getWorkCaseBySlug, siteConfig } from '@/config';
import { toLocale, type LocalePageProps } from '@/lib/locale';
import {
  buildBreadcrumbSchema,
  buildCanonicalAlternates,
  buildServiceSchema,
} from '@/lib/seo';

type ServicePageProps = LocalePageProps<{ slug: string }>;

export function generateStaticParams() {
  return siteConfig.services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = toLocale(localeParam);
  const service = getServiceConfigBySlug(slug);
  if (!service) return {};

  const t = await getTranslations({ locale, namespace: 'services' });

  return {
    title: t(`items.${service.slug}.title`),
    description: t(`items.${service.slug}.summary`),
    alternates: buildCanonicalAlternates(locale, `/services/${service.slug}`),
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = toLocale(localeParam);
  const service = getServiceConfigBySlug(slug);
  if (!service) notFound();

  setRequestLocale(locale);
  const t = await getTranslations('services');
  const tWork = await getTranslations('work');
  const tNav = await getTranslations('nav');
  const tFooter = await getTranslations('footer');

  const title = t(`items.${service.slug}.title`);
  const deliverables = t.raw(`items.${service.slug}.deliverables`) as string[];
  const example = getWorkCaseBySlug(service.caseStudySlug);

  return (
    <>
      <PageHeader
        back={{ href: '/services', label: t('backToServices') }}
        title={title}
        lead={
          <>
            <p className="font-semibold text-ink">
              {t(`items.${service.slug}.tagline`)}
            </p>
            <p className="mt-3">{t(`items.${service.slug}.summary`)}</p>
          </>
        }
      >
        <ButtonLink
          href={`/order?type=${service.slug}&from=${service.caseStudySlug}`}
          size="lg"
        >
          {t('orderSimilar')}
          <MovingIcon icon={ArrowRight} />
        </ButtonLink>
      </PageHeader>

      <Section tone="sheet" className="pb-28 sm:pb-36">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 data-reveal="rise" className="text-heading font-bold text-ink">
              {t('deliverablesLabel')}
            </h2>
            <ul data-reveal="rules" className="ruled mt-6">
              {deliverables.map((item) => (
                <li key={item}>
                  <p className="flex items-baseline gap-4 py-5 leading-relaxed text-ink">
                    <Check
                      aria-hidden="true"
                      className="size-4 shrink-0 translate-y-0.5 text-accent"
                    />
                    {item}
                  </p>
                </li>
              ))}
            </ul>

            <dl data-reveal="group" className="mt-12 grid gap-10 sm:grid-cols-2">
              <div>
                <dt className="font-bold text-ink">{t('forWhomLabel')}</dt>
                <dd className="mt-2 leading-relaxed text-soft">
                  {t(`items.${service.slug}.forWhom`)}
                </dd>
              </div>
              <div>
                <dt className="font-bold text-ink">{t('stackLabel')}</dt>
                <dd className="mt-2 font-mono text-sm leading-relaxed text-soft">
                  {service.stack.join(', ')}
                </dd>
              </div>
            </dl>
          </div>

          {example && (
            <aside
              data-project={example.slug}
              data-reveal="rise"
              className="lg:col-span-5"
            >
              <h2 className="text-base font-semibold text-soft">
                {t('matchedCaseLabel')}
              </h2>
              <DesktopFrame address={addressOf(example.liveUrl)} className="mt-5">
                <div className="relative aspect-[16/10]">
                  <Screenshot
                    project={example}
                    device="desktop"
                    alt={tWork('screenshotAlt', { title: example.title })}
                    priority
                  />
                </div>
              </DesktopFrame>
              <p className="mt-6 text-heading font-bold text-ink">{example.title}</p>
              <p className="mt-2 text-soft">
                {tWork(`cases.${example.slug}.tagline`)}
              </p>
              <ButtonLink
                href={`/work/${example.slug}`}
                variant="secondary"
                className="mt-6"
              >
                {tWork('readCase')}
                <MovingIcon icon={ArrowRight} />
              </ButtonLink>
            </aside>
          )}
        </div>
      </Section>

      <JsonLd
        data={[
          buildServiceSchema({
            locale,
            slug: service.slug,
            name: title,
            description: t(`items.${service.slug}.summary`),
          }),
          buildBreadcrumbSchema(
            [
              { name: tFooter('home'), path: '/' },
              { name: tNav('services'), path: '/services' },
              { name: title, path: `/services/${service.slug}` },
            ],
            locale
          ),
        ]}
      />
    </>
  );
}
