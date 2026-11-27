'use client';

import Link from 'next/link';
import { ArrowRight, Github, Mail, Send, Youtube } from 'lucide-react';
import { siteConfig } from '@/config';
import { useLanguage } from '@/components/language-provider';
import { Button } from '@/components/ui/button';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#0F172A]">
      {/* Conversion CTA Panel */}
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A] px-6 py-12 text-center text-[#F8FAFC] sm:px-12 sm:py-16 dark:bg-slate-900/60">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-indigo-400">
            {t.footer.kicker}
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {t.footer.headingBefore}
            <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
              {t.footer.headingGradient}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-sm leading-relaxed text-slate-300 sm:text-base">
            {t.footer.body}
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg">
              <Link href="/contact">
                <span>{t.footer.cta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <Link
              href="/"
              className="font-display text-base font-bold tracking-wider text-slate-900 dark:text-[#F8FAFC]"
            >
              {siteConfig.brandMark}
            </Link>
            <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
              {t.footer.roleLine} · {siteConfig.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <a
              href={siteConfig.socials.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Telegram</span>
            </a>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={siteConfig.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
            >
              <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
              <span>YouTube</span>
            </a>
            <a
              href={siteConfig.socials.email}
              className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>

          <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
            © {year} {siteConfig.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
