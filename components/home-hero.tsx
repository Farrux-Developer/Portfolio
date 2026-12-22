import { ArrowRight, Download } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { ButtonLink } from '@/components/ui/button';
import { MovingIcon } from '@/components/ui/moving-icon';
import { HeroStage } from '@/components/hero-stage';
import { RisingHeading } from '@/components/motion/rising-heading';
import { siteConfig } from '@/config';
import { richText } from '@/lib/rich-text';

export async function HomeHero() {
  const t = await getTranslations('hero');
  const locale = await getLocale();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-paper pt-12 pb-24 sm:pt-16 lg:pt-20 lg:pb-36"
    >
      <div aria-hidden="true" className="drafting-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="glow -top-[26rem] right-[-8%] -z-10" />

      <div className="sinks shell grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 xl:gap-16">
        <div>
          <p data-reveal="rise" data-shown className="text-base text-soft">
            <span className="block font-semibold text-ink sm:text-lg">
              {siteConfig.owner.name[locale]}
            </span>
            {t('role')}
          </p>

          <RisingHeading
            as="h1"
            id="hero-heading"
            data-shown
            className="mt-6 text-display font-bold text-ink"
          >
            {t.rich('headline', richText)}
          </RisingHeading>

          <p
            data-reveal="rise"
            data-shown
            style={{ '--order': 3 }}
            className="mt-7 max-w-[54ch] text-lead text-soft"
          >
            {t('lead')}
          </p>

          <div
            data-reveal="rise"
            data-shown
            style={{ '--order': 4 }}
            className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3"
          >
            <ButtonLink href="#work" size="lg">
              {t('seeWork')}
              <MovingIcon icon={ArrowRight} />
            </ButtonLink>
            <ButtonLink
              href={siteConfig.owner.resumeUrl}
              variant="secondary"
              size="lg"
            >
              {t('downloadCv')}
              <MovingIcon icon={Download} to="down" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="quiet" size="lg">
              {t('contact')}
            </ButtonLink>
          </div>
        </div>

        <HeroStage />
      </div>
    </section>
  );
}
