import Link from 'next/link';
import { ArrowLeft, Terminal } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center py-20">
      <div className="mx-auto max-w-xl px-4 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-indigo-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-indigo-400">
          <Terminal className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="mt-6 font-mono text-sm font-semibold text-indigo-600 dark:text-indigo-400">
          404 · Route Not Found
        </p>

        <h1 className="mt-3 text-balance font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-[#F8FAFC]">
          Looks like this route didn’t make it to production.
        </h1>

        <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
          Either the URL was mistyped or this page moved during a recent refactor. Let’s get you back on track.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4F46E5] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-500/40 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100"
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
