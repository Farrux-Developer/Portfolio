import { ArrowUpRight, Github } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { siteConfig } from '@/config';

export async function LabGrid() {
  const t = await getTranslations('lab');

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="perf-section border-b border-zinc-200/80 bg-[#FCFBF9] py-20 sm:py-24 dark:border-zinc-800/80 dark:bg-[#0D0D10]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            {t('kicker')}
          </p>
          <h2
            id="lab-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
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

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.labRepos.map((repo) => (
            <article
              key={repo.slug}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-[#141418]"
            >
              <div>
                <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                  {repo.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t(`items.${repo.slug}`)}
                </p>
              </div>

              <div className="mt-5 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
                <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {repo.stack.join(' · ')}
                </p>
                <div className="mt-3 flex items-center gap-4 text-xs font-semibold">
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-950 hover:underline dark:text-white"
                  >
                    <span>{t('liveLink')}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t('repoLink')}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
