import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Dimension } from '@/components/draft/dimension';
import {
  addressOf,
  DESKTOP,
  DesktopFrame,
  PHONE,
  PhoneFrame,
  Screenshot,
} from '@/components/draft/screens';
import { MovingIcon } from '@/components/ui/moving-icon';
import { getWorkCaseBySlug } from '@/config';

const project = getWorkCaseBySlug('umomax')!;

export async function HeroStage() {
  const t = await getTranslations('hero.stage');

  return (
    <figure data-reveal="draw" data-shown>
      <Dimension width={DESKTOP.width} className="mb-3" />
      <div className="relative">
        <DesktopFrame address={addressOf(project.liveUrl)}>
          <div className="relative aspect-[16/9]">
            <Screenshot
              project={project}
              device="desktop"
              alt={t('desktopAlt')}
              sizes="(max-width: 1024px) 94vw, 700px"
              priority
            />
          </div>
        </DesktopFrame>
        <div className="absolute top-[64%] left-[4%] w-[18%]">
          <PhoneFrame>
            <Screenshot
              project={project}
              device="phone"
              alt={t('phoneAlt')}
              sizes="(max-width: 1024px) 20vw, 150px"
              priority
            />
          </PhoneFrame>
          <Dimension width={PHONE.width} className="mt-3" />
        </div>
      </div>
      <figcaption className="mt-5 min-h-28 pl-[26%] text-sm leading-relaxed text-soft sm:min-h-36">
        {t('caption')}{' '}
        <Link
          href={`/work/${project.slug}`}
          className="underline-draw inline-flex items-center gap-1.5 font-semibold text-ink"
        >
          {t('caseStudy')}
          <MovingIcon icon={ArrowRight} className="size-3.5" />
        </Link>
      </figcaption>
    </figure>
  );
}
