import { ArrowUpRight, Github } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { ButtonLink } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MovingIcon } from '@/components/ui/moving-icon';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { siteConfig } from '@/config';
import { richText } from '@/lib/rich-text';

export async function LabGrid() {
  const t = await getTranslations('lab');

  return (
    <Section id="lab" tone="sheet" aria-labelledby="lab-heading">
      <SectionHeading id="lab-heading" lead={t('subheading')}>
        {t.rich('heading', richText)}
      </SectionHeading>

      <div
        data-reveal="group"
        data-light
        className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-3"
      >
        {siteConfig.labRepos.map((repo) => (
          <Card as="article" key={repo.slug} className="flex h-full flex-col">
            <h3 className="text-xl font-bold tracking-tight">{repo.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-soft">
              {t(`items.${repo.slug}`)}
            </p>
            <p className="mt-auto pt-8 font-mono text-xs leading-relaxed text-faint">
              {repo.stack.join(', ')}
            </p>
            <div className="mt-4 flex gap-6 border-t border-line pt-4">
              <ButtonLink href={repo.liveUrl} variant="quiet">
                {t('liveLink')}
                <span className="sr-only">: {repo.title}</span>
                <MovingIcon icon={ArrowUpRight} to="up-right" />
              </ButtonLink>
              <ButtonLink href={repo.githubUrl} variant="quiet">
                <Github aria-hidden="true" className="size-4" />
                {t('repoLink')}
                <span className="sr-only">: {repo.title}</span>
              </ButtonLink>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
