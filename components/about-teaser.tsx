import { ArrowRight, Download } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { ButtonLink } from '@/components/ui/button';
import { ExperienceList } from '@/components/experience-list';
import { MovingIcon } from '@/components/ui/moving-icon';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { siteConfig } from '@/config';
import { richText } from '@/lib/rich-text';

export async function AboutTeaser() {
  const t = await getTranslations('about');

  return (
    <Section id="about" aria-labelledby="about-heading">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-28">
            <SectionHeading id="about-heading">
              {t.rich('statement', richText)}
            </SectionHeading>
            <div
              data-reveal="rise"
              style={{ '--order': 3 }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <ButtonLink href={siteConfig.owner.resumeUrl}>
                {t('downloadCv')}
                <MovingIcon icon={Download} to="down" />
              </ButtonLink>
              <ButtonLink href="/about" variant="quiet">
                {t('readMore')}
                <MovingIcon icon={ArrowRight} />
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <ExperienceList />
        </div>
      </div>
    </Section>
  );
}
