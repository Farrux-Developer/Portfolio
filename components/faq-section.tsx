import { Plus } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { buildFaqSchema } from '@/lib/seo';

export async function FaqSection() {
  const t = await getTranslations('faq');
  const items = t.raw('items') as { q: string; a: string }[];
  const faqSchema = buildFaqSchema(items);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="perf-section border-b border-zinc-200/80 bg-white py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            {t('kicker')}
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
          >
            {t('headingBefore')}
            <span className="font-serif font-normal italic text-zinc-700 dark:text-zinc-300">
              {t('headingItalic')}
            </span>
          </h2>
        </div>

        <div className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {items.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-display text-base font-semibold text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:text-lg dark:text-white">
                <span>{item.q}</span>
                <Plus
                  className="h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 group-open:rotate-45 dark:text-zinc-400"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 pr-8 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </div>
    </section>
  );
}
