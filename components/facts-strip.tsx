import { getTranslations } from 'next-intl/server';
import { Section } from '@/components/ui/section';
import { siteConfig } from '@/config';

export async function FactsStrip() {
  const t = await getTranslations('facts');
  const items = t.raw('items') as { value: string; label: string }[];

  return (
    <Section tone="sheet" aria-label={t('label')}>
      <dl
        data-reveal="rules"
        className="ruled ruled-top grid grid-cols-2 gap-x-6 gap-y-10 [--rule:var(--ink)] lg:grid-cols-4 lg:gap-x-10"
      >
        {items.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end pt-4">
            <dt className="mt-1.5 max-w-[26ch] text-sm leading-snug text-soft">
              {label}
            </dt>
            <dd className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <h2 data-reveal="rise" className="mt-20 text-base font-semibold text-ink sm:mt-28">
        {t('stackLabel')}
      </h2>
      <ul
        data-reveal="lines"
        className="stack-list mt-5 text-title font-medium text-ink"
      >
        {siteConfig.stack.map((name) => (
          <li key={name} className="word">
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
