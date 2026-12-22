import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/components/link';
import { Drawing } from '@/components/draft/drawing';
import { addressOf, DesktopFrame, Screenshot } from '@/components/draft/screens';
import { BuildLine } from '@/components/motion/build-line';
import { ButtonLink } from '@/components/ui/button';
import { MovingIcon } from '@/components/ui/moving-icon';
import { WorkFilter } from '@/components/work-filter';
import { siteConfig, type WorkCaseStudy } from '@/config';

/** All projects. The cards render on the server; only the filter is client code. */
export async function WorkCatalog() {
  const t = await getTranslations('work');

  return (
    <WorkFilter
      label={t('filterLabel')}
      allLabel={t('filterAll')}
      items={siteConfig.work.map((project, index) => ({
        slug: project.slug,
        category: project.category,
        card: <WorkCard project={project} priority={index < 2} />,
      }))}
    />
  );
}

async function WorkCard({
  project,
  priority,
}: {
  project: WorkCaseStudy;
  priority: boolean;
}) {
  const t = await getTranslations('work');

  return (
    <article data-project={project.slug} className="build-on-hover flex h-full flex-col">
      <div data-tilt>
        <DesktopFrame address={addressOf(project.liveUrl)}>
          <div className="build-stage aspect-[16/10]">
            <Screenshot
              project={project}
              device="desktop"
              alt={t('screenshotAlt', { title: project.title })}
              priority={priority}
            />
            <BuildLine drawing={<Drawing slug={project.slug} />} />
          </div>
        </DesktopFrame>
      </div>
      <p className="mt-6 font-mono text-sm text-faint">
        {project.category}, {project.year}
      </p>
      <h2 className="mt-2 text-heading font-bold text-ink">
        <Link href={`/work/${project.slug}`} className="underline-draw">
          {project.title}
        </Link>
      </h2>
      <p className="mt-3 leading-relaxed text-soft">
        {t(`cases.${project.slug}.summary`)}
      </p>
      <p className="mt-4 font-mono text-xs leading-relaxed text-faint">
        {project.techStack.join(', ')}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-6">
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
    </article>
  );
}
