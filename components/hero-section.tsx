'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
  Terminal,
} from 'lucide-react';
import { siteConfig } from '@/config';
import { useLanguage } from '@/components/language-provider';
import { Button } from '@/components/ui/button';
import { AnimatedGridPattern } from '@/components/magicui/animated-grid-pattern';
import { Spotlight } from '@/components/aceternity/spotlight';

const CODE_LINES = [
  "import 'server-only';",
  "import { z } from 'zod';",
  '',
  'const TitleSchema = z.object({',
  '  id: z.number(),',
  '  title: z.string(),',
  '  rating: z.number().min(0).max(10),',
  '});',
  '',
  'export async function getTitle(id: string) {',
  '  const url = `${TMDB_API}/movie/${id}`;',
  '  const res = await fetch(url, {',
  '    next: { revalidate: 3600 },',
  '  });',
  '  return TitleSchema.parse(await res.json());',
  '}',
];

export function HeroSection() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [charCount, setCharCount] = React.useState(0);
  const [deleting, setDeleting] = React.useState(false);

  const roles = t.hero.roles;
  const activeRole = roles[roleIndex % roles.length];

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    const tickMs = deleting ? 28 : charCount === activeRole.length ? 1800 : 52;
    const timer = window.setTimeout(() => {
      if (!deleting && charCount < activeRole.length) {
        setCharCount((c) => c + 1);
      } else if (!deleting && charCount >= activeRole.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setRoleIndex((idx) => (idx + 1) % roles.length);
      }
    }, tickMs);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, charCount, deleting, activeRole, roles.length]);

  const displayedRole = prefersReducedMotion
    ? activeRole
    : activeRole.slice(0, Math.min(charCount, activeRole.length));

  const scrollToWork = () => {
    const el = document.getElementById('selected-work');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      aria-label="Hero"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <AnimatedGridPattern />
      <Spotlight />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Hiring-Manager Value Pitch */}
          <div className="min-w-0 lg:col-span-7">
            <p className="inline-flex max-w-full items-center gap-2 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 font-mono text-xs font-medium text-indigo-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-indigo-400">
              <span className="truncate">{t.hero.kicker}</span>
            </p>

            {/* Typing role line */}
            <div
              aria-live="polite"
              className="mt-5 flex min-h-[28px] items-center font-mono text-sm font-semibold tracking-wide text-slate-700 dark:text-slate-300"
            >
              <span className="mr-2 text-indigo-500" aria-hidden="true">
                &gt;
              </span>
              <span>{displayedRole}</span>
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-indigo-500"
                />
              )}
            </div>

            {/* 56–72px Bold Display Headline with #4F46E5 -> #7C3AED Gradient */}
            <h1 className="mt-3 text-balance font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.04] tracking-tight text-slate-900 dark:text-[#F8FAFC]">
              {t.hero.titleBefore}
              <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
                {t.hero.titleGradient}
              </span>
              {t.hero.titleAfter}
            </h1>

            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {t.hero.lead}
            </p>

            {/* Two Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button type="button" size="lg" onClick={scrollToWork}>
                <span>{t.hero.primaryCta}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button asChild variant="secondary" size="lg">
                <a href={siteConfig.resumeUrl} download="Farrux-CV.pdf">
                  <Download className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  <span>{t.hero.downloadCv}</span>
                </a>
              </Button>

              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center px-2 text-sm font-semibold text-indigo-600 transition-colors hover:text-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400 dark:hover:text-violet-400"
              >
                {t.hero.secondaryCta} →
              </Link>
            </div>

            {/* Social icon row from config */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-indigo-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-indigo-400"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socials.email}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-indigo-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.socials.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-indigo-400"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Interactive Code Editor Architectural Visual */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0F172A] shadow-2xl transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/60 hover:shadow-[0_16px_40px_-14px_rgba(79,70,229,0.35)] dark:border-slate-800">
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <Terminal className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                  <span>{t.hero.codeFilename}</span>
                </div>
                <span className="font-mono text-[11px] text-indigo-400">TypeScript · Strict</span>
              </div>

              <pre className="overflow-x-auto p-5 font-mono text-xs leading-6 text-slate-200">
                <code>
                  {CODE_LINES.map((line, i) => (
                    <div key={i} className="flex">
                      <span className="mr-4 inline-block w-5 select-none text-right text-slate-600">
                        {i + 1}
                      </span>
                      <span
                        className={
                          line.startsWith('import') || line.startsWith('export')
                            ? 'text-indigo-300'
                            : line.includes('Schema')
                              ? 'text-violet-300'
                              : 'text-slate-200'
                        }
                      >
                        {line || ' '}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>

              <div className="grid grid-cols-3 border-t border-slate-800 bg-slate-900/60 px-4 py-3.5">
                {t.hero.metrics.map((m) => (
                  <div key={m.label} className="min-w-0 px-1">
                    <p className="font-display text-lg font-bold tabular-nums text-[#F8FAFC]">
                      {m.value}
                    </p>
                    <p className="truncate font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle scroll-down indicator */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={scrollToWork}
            aria-label={t.hero.primaryCta}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors duration-150 hover:border-indigo-500/60 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-indigo-400"
          >
            <ArrowDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
