import { getTranslations } from 'next-intl/server';

export async function ProcessSection() {
  const t = await getTranslations('process');
  const steps = t.raw('steps') as {
    number: string;
    title: string;
    description: string;
  }[];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="perf-section border-b border-zinc-200/80 bg-white py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            {t('kicker')}
          </p>
          <h2
            id="process-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl dark:text-white"
          >
            {t('headingBefore')}
            <span className="font-serif font-normal italic text-zinc-700 dark:text-zinc-300">
              {t('headingItalic')}
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {t('subheading')}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-[#FCFBF9] p-6 dark:border-zinc-800 dark:bg-[#111111]"
            >
              <div>
                <p className="font-mono text-xs font-semibold tabular-nums text-zinc-500 dark:text-zinc-400">
                  {step.number}
                </p>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
