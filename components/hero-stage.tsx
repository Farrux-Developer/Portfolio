import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/components/link';
import { Dimension } from '@/components/draft/dimension';
import { Drawing } from '@/components/draft/drawing';
import {
  addressOf,
  PhoneFrame,
  Screenshot,
} from '@/components/draft/screens';
import { HeroScene } from '@/components/motion/hero-scene';
import { MovingIcon } from '@/components/ui/moving-icon';
import { XrayButton } from '@/components/xray/xray-button';
import { getWorkCaseBySlug } from '@/config';
import { DESKTOP, PHONE } from '@/lib/screenshots';

const project = getWorkCaseBySlug('umomax')!;

/** A real project, half drawing and half website. */
export async function HeroStage() {
  const t = await getTranslations('hero.stage');
  const tXray = await getTranslations('xray');

  return (
    <figure data-project={project.slug} data-reveal="draw" data-shown>
      <HeroScene
        above={<Dimension width={DESKTOP.width} className="mb-3" />}
        address={addressOf(project.liveUrl)}
        labels={{ slider: t('slider'), built: t('built'), draft: t('draft') }}
        screen={
          <Screenshot
            project={project}
            device="desktop"
            alt={t('desktopAlt')}
            priority
          />
        }
        drawing={<Drawing slug={project.slug} height={810} />}
      >
        <div className="hero-phone pointer-events-none absolute top-[64%] left-[4%] w-[18%]">
          <PhoneFrame>
            <Screenshot
              project={project}
              device="mobile"
              alt={t('phoneAlt')}
            />
          </PhoneFrame>
          <Dimension width={PHONE.width} className="mt-3" />
        </div>
      </HeroScene>
      <figcaption className="mt-5 min-h-28 pl-[26%] text-sm leading-relaxed text-soft sm:min-h-36">
        {t('caption')}{' '}
        <Link
          href={`/work/${project.slug}`}
          className="underline-draw inline-flex items-center gap-1.5 font-semibold text-ink"
        >
          {t('caseStudy')}
          <MovingIcon icon={ArrowRight} className="size-3.5" />
        </Link>
        <XrayButton className="mt-2 flex">{tXray('button')}</XrayButton>
      </figcaption>
    </figure>
  );
}
