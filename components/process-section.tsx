import { getTranslations } from 'next-intl/server';
import { HouseStory } from '@/components/motion/house-story';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { richText } from '@/lib/rich-text';

export async function ProcessSection() {
  const t = await getTranslations('process');
  const steps = t.raw('steps') as { title: string; description: string }[];

  return (
    <Section id="process" tone="ink" aria-labelledby="process-heading">
      <SectionHeading id="process-heading" lead={t('subheading')}>
        {t.rich('heading', richText)}
      </SectionHeading>

      <HouseStory hint={t('turnHint')}>
        {steps.map((step, index) => (
          <li key={step.title} className="house-step">
            <h3 className="text-title font-bold">
              <span className="mb-3 block font-mono text-sm font-medium tracking-normal text-accent">
                {index + 1}/{steps.length}
              </span>
              {step.title}
            </h3>
            <p className="mt-4 max-w-[46ch] leading-relaxed text-soft">
              {step.description}
            </p>
          </li>
        ))}
      </HouseStory>
    </Section>
  );
}
