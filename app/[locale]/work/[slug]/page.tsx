import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Dimension } from '@/components/draft/dimension';
import { Drawing } from '@/components/draft/drawing';
import {
  addressOf,
  DESKTOP,
  DesktopFrame,
  PHONE,
  PhoneFrame,
  Screenshot,
} from '@/components/draft/screens';
import { JsonLd } from '@/components/json-ld';
import { BuildOnScroll } from '@/components/motion/build-on-scroll';
import { ButtonLink } from '@/components/ui/button';
import { MovingIcon } from '@/components/ui/moving-icon';
import { PageHeader } from '@/components/ui/page-header';
import { Section } from '@/components/ui/section';
import { getWorkCaseBySlug, siteConfig, type WorkCaseStudy } from '@/config';
import { toLocale, type LocalePageProps } from '@/lib/locale';
import {
  buildBreadcrumbSchema,
  buildCanonicalAlternates,
  buildWorkCaseSchema,
} from '@/lib/seo';

type WorkCasePageProps = LocalePageProps<{ slug: string }>;

export function generateStaticParams() {
  return siteConfig.work.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkCasePageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = toLocale(localeParam);
  const project = getWorkCaseBySlug(slug);
  if (!project) return {};

  const t = await getTranslations({ locale, namespace: 'work' });

  return {
    title: `${project.title} — ${t(`cases.${project.slug}.tagline`)}`,
    description: t(`cases.${project.slug}.summary`),
    alternates: buildCanonicalAlternates(locale, `/work/${project.slug}`),
  };
}

export default async function WorkCasePage({ params }: WorkCasePageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = toLocale(localeParam);
  const project = getWorkCaseBySlug(slug);
  if (!project) notFound();

  setRequestLocale(locale);
  const t = await getTranslations('work');
  const tNav = await getTranslations('nav');
  const tFooter = await getTranslations('footer');
  const highlights = t.raw(`cases.${project.slug}.highlights`) as string[];

  const work: WorkCaseStudy[] = siteConfig.work;
  const index = work.indexOf(project);
  const previous = work[(index - 1 + work.length) % work.length];
  const next = work[(index + 1) % work.length];

  return (
    <article>
      <PageHeader
        back={{ href: '/work', label: t('backToWork') }}
        note={`${project.category}, ${project.year}`}
        title={project.title}
        lead={
          <>
            <p className="font-semibold text-ink">
              {t(`cases.${project.slug}.tagline`)}
            </p>
            <p className="mt-3">{t(`cases.${project.slug}.summary`)}</p>
          </>
        }
      >
        <ButtonLink href={project.liveUrl} size="lg">
          {t('liveSite')}
          <MovingIcon icon={ArrowUpRight} to="up-right" />
        </ButtonLink>
        <ButtonLink href={project.githubUrl} variant="secondary" size="lg">
          <Github aria-hidden="true" className="size-4" />
          {t('sourceCode')}
        </ButtonLink>
        <ButtonLink
          href={`/order?type=${project.serviceMatch}&from=${project.slug}`}
          variant="quiet"
          size="lg"
          className="sm:ml-3"
        >
          {t('orderSimilar')}
        </ButtonLink>
      </PageHeader>

      <Section tone="sheet" aria-label={t('screensLabel')}>
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
          <div data-reveal="draw">
            <Dimension width={DESKTOP.width} className="mb-3" />
            <DesktopFrame address={addressOf(project.liveUrl)}>
              <BuildOnScroll
                drawing={<Drawing slug={project.slug} />}
                className="aspect-[16/10]"
              >
                <Screenshot
                  project={project}
                  device="desktop"
                  alt={t('screenshotAlt', { title: project.title })}
                  sizes="(max-width: 1024px) 94vw, 880px"
                  priority
                />
              </BuildOnScroll>
            </DesktopFrame>
          </div>
          <div data-reveal="draw" className="mx-auto w-full max-w-[15rem] lg:max-w-none">
            <Dimension width={PHONE.width} className="mb-3" />
            <PhoneFrame>
              <Screenshot
                project={project}
                device="phone"
                alt={t('phoneAlt', { title: project.title })}
                sizes="280px"
              />
            </PhoneFrame>
          </div>
        </div>
      </Section>

      <Section>
        <div
          data-reveal="rules"
          className="ruled ruled-top grid gap-14 [--rule:var(--ink)] lg:grid-cols-2 lg:gap-20"
        >
          {(['problem', 'solution'] as const).map((part) => (
            <div key={part} className="pt-6">
              <h2 className="text-heading font-bold text-ink">
                {t(`${part}Label`)}
              </h2>
              <p className="mt-4 text-lead text-soft">
                {t(`cases.${project.slug}.${part}`)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-24 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 data-reveal="rise" className="text-heading font-bold text-ink">
              {t('architectureLabel')}
            </h2>
            <ul data-reveal="rules" className="ruled ruled-top mt-6">
              {highlights.map((item) => (
                <li key={item}>
                  <p className="py-4 leading-relaxed text-soft">{item}</p>
                </li>
              ))}
            </ul>
            <div data-reveal="rise">
              <h2 className="mt-8 text-heading font-bold text-ink">{t('stackLabel')}</h2>
              <p className="mt-3 font-mono text-sm leading-relaxed text-soft">
                {project.techStack.join(', ')}
              </p>
            </div>
          </div>

          <div
            data-tone="ink"
            data-reveal="rise"
            className="self-start overflow-hidden rounded-3xl border border-line bg-paper text-ink shadow-raised lg:col-span-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-6 py-4 sm:px-8">
              <h2 className="font-semibold">{t('codeLabel')}</h2>
              <p className="font-mono text-xs text-soft">{project.codeFile}</p>
            </div>
            <pre
              tabIndex={0}
              className="overflow-x-auto p-6 font-mono text-sm leading-relaxed text-strong sm:p-8"
            >
              <code>{project.codeSnippet}</code>
            </pre>
          </div>
        </div>
      </Section>

      <nav
        aria-label={t('backToWork')}
        className="shell grid gap-px pb-24 sm:grid-cols-2 sm:pb-32"
      >
        {[
          { project: previous, label: t('prevCase'), icon: ArrowLeft, to: 'left' },
          { project: next, label: t('nextCase'), icon: ArrowRight, to: 'right' },
        ].map(({ project: other, label, icon, to }) => (
          <Link
            key={to}
            href={`/work/${other.slug}`}
            className={`group border-t border-line-strong py-8 ${to === 'right' ? 'sm:text-right' : ''}`}
          >
            <span
              className={`inline-flex items-center gap-2 text-sm text-soft ${to === 'right' ? 'sm:flex-row-reverse' : ''}`}
            >
              <MovingIcon icon={icon} to={to as 'left' | 'right'} />
              {label}
            </span>
            <span className="mt-2 block text-title font-bold text-ink">
              {other.title}
            </span>
          </Link>
        ))}
      </nav>

      <JsonLd
        data={[
          buildWorkCaseSchema({
            locale,
            project,
            description: t(`cases.${project.slug}.summary`),
          }),
          buildBreadcrumbSchema(
            [
              { name: tFooter('home'), path: '/' },
              { name: tNav('work'), path: '/work' },
              { name: project.title, path: `/work/${project.slug}` },
            ],
            locale
          ),
        ]}
      />
    </article>
  );
}
