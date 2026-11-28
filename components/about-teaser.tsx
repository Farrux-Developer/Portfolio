import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export async function AboutTeaser() {
  const t = await getTranslations('about');
  const details = t.raw('details') as { label: string; text: string }[];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="perf-section border-b border-zinc-200/80 bg-white py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              {t('kicker')}
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
            >
              {t('headingBefore')}
              <span className="font-serif font-normal italic text-zinc-700 dark:text-zinc-300">
                {t('headingItalic')}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {t('lead')}
            </p>
            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-950 dark:text-white dark:decoration-zinc-700"
              >
                <span>{t('readMore')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-7">
            {details.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-zinc-200 bg-[#FCFBF9] p-6 dark:border-zinc-800 dark:bg-[#111111]"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
