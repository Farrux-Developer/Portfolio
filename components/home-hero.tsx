import { ArrowDown, ArrowUpRight, Send } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { siteConfig } from '@/config';
import { HeroArchitecturalCanvas } from '@/components/hero-architectural-canvas';

export async function HomeHero() {
  const t = await getTranslations('hero');

  return (
    <section
      aria-label="Hero"
      className="bg-swiss-grid relative overflow-hidden border-b border-zinc-200/80 bg-white/70 py-16 sm:py-24 lg:py-28 dark:border-zinc-800/80 dark:bg-[#09090B]/70"
    >
      <HeroArchitecturalCanvas />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <p className="font-mono text-xs font-medium tracking-wider text-zinc-600 dark:text-zinc-400">
            {t('eyebrow')}
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.35rem,5.4vw,4.65rem)] font-bold leading-[1.03] tracking-tight text-zinc-950 dark:text-white">
            {t('headlineBefore')}
            <span className="font-serif font-normal italic text-zinc-700 dark:text-zinc-300">
              {t('headlineItalic')}
            </span>
            {t('headlineAfter')}
          </h1>

          <p className="mt-6 max-w-[64ch] text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
            {t('lead')}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Link
              href="/order"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-zinc-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>{t('primaryCta')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href="#work"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:border-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-500"
            >
              <span>{t('secondaryCta')}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.socials.telegramDm}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1.5 px-2 text-sm font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-950 hover:decoration-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-zinc-300 dark:decoration-zinc-700 dark:hover:text-white"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('contactLink')}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
