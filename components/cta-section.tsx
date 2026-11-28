import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { siteConfig } from '@/config';
import { Reveal } from '@/components/motion-primitives';

export function CtaSection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="border-t border-slate-200/70 py-24 lg:py-32 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="max-w-2xl">
              <h2
                id="cta-heading"
                className="text-balance font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F8FAFC]"
              >
                Need an engineer who ships the entire vertical slice?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                Available for senior full-stack roles and high-leverage product sprints. {siteConfig.contact.responsePromise}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/order"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4F46E5] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0F172A]"
                >
                  Start a Conversation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.socials.email}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:text-indigo-300"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
