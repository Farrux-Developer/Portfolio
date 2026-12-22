import { getTranslations } from 'next-intl/server';
import { Dimension } from '@/components/draft/dimension';
import { Drawing } from '@/components/draft/drawing';
import {
  addressOf,
  DesktopFrame,
  PhoneFrame,
  Screenshot,
} from '@/components/draft/screens';
import { BuildLine } from '@/components/motion/build-line';
import { BuildOnScroll } from '@/components/motion/build-on-scroll';
import type { WorkCaseStudy } from '@/config';
import { DESKTOP } from '@/lib/screenshots';
import { cn } from '@/lib/utils';

type ProjectScreensProps = {
  project: WorkCaseStudy;
  /** Scrolling builds the screen from its drawing, or it builds itself once at the top of a page. */
  builds: 'on-scroll' | 'on-load';
  phoneSide?: 'left' | 'right';
};

/** A project on a desktop and a phone. Moves along when its case study opens. */
export async function ProjectScreens({
  project,
  builds,
  phoneSide = 'right',
}: ProjectScreensProps) {
  const t = await getTranslations('work');
  const onLoad = builds === 'on-load';
  const drawing = <Drawing slug={project.slug} />;
  const screen = (
    <Screenshot
      project={project}
      device="desktop"
      alt={t('screenshotAlt', { title: project.title })}
      priority={onLoad}
    />
  );

  return (
    <div
      data-project={project.slug}
      data-reveal="draw"
      data-shown={onLoad || undefined}
      className={cn(
        !onLoad && 'stands-up',
        phoneSide === 'left' && '[--lean:14deg]'
      )}
    >
      <Dimension width={DESKTOP.width} className="mb-3" />
      <div data-tilt className="relative">
        <DesktopFrame address={addressOf(project.liveUrl)}>
          {onLoad ? (
            <div data-axis="y" className="build-stage build-on-load aspect-[16/10]">
              {screen}
              <BuildLine drawing={drawing} />
            </div>
          ) : (
            <BuildOnScroll drawing={drawing} className="aspect-[16/10]">
              {screen}
            </BuildOnScroll>
          )}
        </DesktopFrame>
        <PhoneFrame
          className={cn(
            'absolute -bottom-8 w-[19%]',
            phoneSide === 'right' ? '-right-1 sm:-right-5' : '-left-1 sm:-left-5'
          )}
        >
          <Screenshot
            project={project}
            device="mobile"
            alt={onLoad ? t('phoneAlt', { title: project.title }) : ''}
          />
        </PhoneFrame>
      </div>
    </div>
  );
}
