import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Dimension } from '@/components/draft/dimension';
import { Drawing } from '@/components/draft/drawing';
import {
  addressOf,
  DESKTOP,
  DesktopFrame,
  PhoneFrame,
  Screenshot,
} from '@/components/draft/screens';
import { BuildOnScroll } from '@/components/motion/build-on-scroll';
import { ButtonLink } from '@/components/ui/button';
import { MovingIcon } from '@/components/ui/moving-icon';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { siteConfig, type WorkCaseStudy } from '@/config';
import { richText } from '@/lib/rich-text';
import { cn } from '@/lib/utils';

export async function FeaturedWork() {
  const t = await getTranslations('work');
  const featured = siteConfig.work.filter((project) => project.featured);

  return (
    <Section id="work" aria-labelledby="work-heading">
      <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading id="work-heading" lead={t('subheading')}>
          {t.rich('heading', richText)}
        </SectionHeading>
        <div data-reveal="rise" style={{ '--order': 2 }}>
          <ButtonLink href="/work" variant="secondary">
            {t('viewAll')}
            <MovingIcon icon={ArrowRight} />
          </ButtonLink>
        </div>
      </div>

      <div className="mt-16 space-y-24 sm:mt-24 lg:space-y-40">
        {featured.map((project, index) => (
          <FeaturedProject
            key={project.slug}
            project={project}
            screensFirst={index % 2 === 0}
          />
        ))}
      </div>
    </Section>
  );
}

async function FeaturedProject({
  project,
  screensFirst,
}: {
  project: WorkCaseStudy;
  screensFirst: boolean;
}) {
  const t = await getTranslations('work');
  const highlights = t.raw(`cases.${project.slug}.highlights`) as string[];

  return (
    <article className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-12 xl:gap-x-20">
      <div
        data-reveal="draw"
        className={cn('lg:col-span-7', !screensFirst && 'lg:order-2')}
      >
        <Dimension width={DESKTOP.width} className="mb-3" />
        <div className="relative">
          <DesktopFrame address={addressOf(project.liveUrl)}>
            <BuildOnScroll
              drawing={<Drawing slug={project.slug} />}
              className="aspect-[16/10]"
            >
              <Screenshot
                project={project}
                device="desktop"
                alt={t('screenshotAlt', { title: project.title })}
                sizes="(max-width: 1024px) 94vw, 700px"
              />
            </BuildOnScroll>
          </DesktopFrame>
          <PhoneFrame
            className={cn(
              'absolute -bottom-8 w-[19%]',
              screensFirst ? '-right-1 sm:-right-5' : '-left-1 sm:-left-5'
            )}
          >
            <Screenshot project={project} device="phone" alt="" sizes="(max-width: 1024px) 18vw, 140px" />
          </PhoneFrame>
        </div>
      </div>

      <div data-reveal="group" className="lg:col-span-5">
        <h3 className="text-title font-bold text-ink">
          <Link href={`/work/${project.slug}`} className="underline-draw">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 font-medium text-strong">
          {t(`cases.${project.slug}.tagline`)}
        </p>
        <p className="mt-5 leading-relaxed text-soft">
          {t(`cases.${project.slug}.summary`)}
        </p>
        <ul className="mt-6 space-y-2.5 border-l border-line-strong pl-5 text-sm leading-relaxed text-soft">
          {highlights.slice(0, 2).map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href={`/work/${project.slug}`} className="max-sm:w-full">
            {t('readCase')}
            <span className="sr-only">: {project.title}</span>
            <MovingIcon icon={ArrowRight} />
          </ButtonLink>
          <ButtonLink href={project.liveUrl} variant="quiet">
            {t('liveSite')}
            <span className="sr-only">: {project.title}</span>
            <MovingIcon icon={ArrowUpRight} to="up-right" />
          </ButtonLink>
          <ButtonLink href={project.githubUrl} variant="quiet">
            <Github aria-hidden="true" className="size-4" />
            {t('sourceCode')}
            <span className="sr-only">: {project.title}</span>
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
