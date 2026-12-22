import { Plus } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { JsonLd } from '@/components/json-ld';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { richText } from '@/lib/rich-text';
import { buildFaqSchema } from '@/lib/seo';

export async function FaqSection() {
  const t = await getTranslations('faq');
  const items = t.raw('items') as { q: string; a: string }[];

  return (
    <Section id="faq" tone="sheet" aria-labelledby="faq-heading" className="pb-28 sm:pb-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <SectionHeading id="faq-heading" className="lg:col-span-5">
          {t.rich('heading', richText)}
        </SectionHeading>
        <div className="lg:col-span-7">
          {items.map((item) => (
            <details
              key={item.q}
              className="group border-t border-line-strong last:border-b"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  aria-hidden="true"
                  className="size-5 shrink-0 text-accent transition-transform duration-300 ease-settle group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[62ch] pr-10 pb-7 leading-relaxed text-soft">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={buildFaqSchema(items)} />
    </Section>
  );
}
