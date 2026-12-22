import { getTranslations } from 'next-intl/server';
import { HouseSketch, type HouseMoment } from '@/components/draft/house-sketch';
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

      <ol className="process-steps mt-14 grid gap-x-8 gap-y-16 sm:mt-20 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} data-reveal="draw">
            <HouseSketch moment={(index + 1) as HouseMoment} />
            <div className="drawn-rule mt-6 mb-5" />
            <h3 className="flex items-baseline gap-2.5 text-lg font-bold">
              <span className="font-mono text-sm font-medium text-accent">
                {index + 1}
              </span>
              {step.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-soft">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
