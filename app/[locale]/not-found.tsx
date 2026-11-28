import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function LocaleNotFound() {
  const t = useTranslations('notFound');

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-20">
      <div className="max-w-md rounded-3xl border border-zinc-200 bg-[#FCFBF9] p-8 text-center dark:border-zinc-800 dark:bg-[#111111]">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
          {t('code')}
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-zinc-950 dark:text-white">
          {t('heading')}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {t('body')}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[42px] items-center rounded-xl bg-zinc-950 px-5 py-2 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950"
          >
            {t('home')}
          </Link>
          <Link
            href="/order"
            className="inline-flex min-h-[42px] items-center rounded-xl border border-zinc-300 px-5 py-2 text-sm font-medium text-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
          >
            {t('order')}
          </Link>
        </div>
      </div>
    </div>
  );
}
