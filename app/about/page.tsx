import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Coffee, Download } from 'lucide-react';
import { siteConfig } from '@/config';

const PORTRAIT_BLUR =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiMwRjE3MkEiLz48L3N2Zz4=';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Farrux’s engineering background, technical philosophy, core values, and current focus.',
};

export default function AboutPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Portrait Frame + Quick Info */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-[#0F172A]">
                <Image
                  src={siteConfig.about.photoUrl}
                  alt="Farrux — Full-Stack Developer"
                  width={800}
                  height={800}
                  priority
                  placeholder="blur"
                  blurDataURL={PORTRAIT_BLUR}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 px-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                {siteConfig.about.photoCaption}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={siteConfig.resumeUrl}
                download="Farrux-CV.pdf"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-500/40 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100"
              >
                Contact
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Story, Philosophy, Learning, Human Detail */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              About {siteConfig.name}
            </p>
            <h1 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-[#F8FAFC]">
              {siteConfig.about.headline}
            </h1>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {siteConfig.about.bio.map((paragraph, idx) => (
                <p key={idx} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Technical Philosophy */}
            <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900/60">
              <h2 className="font-display text-xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                Technical Philosophy
              </h2>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {siteConfig.about.techPhilosophy}
              </p>
            </div>

            {/* Values */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {siteConfig.about.values.map((val) => (
                <div
                  key={val.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <h3 className="font-display text-base font-bold text-slate-950 dark:text-[#F8FAFC]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Currently Learning & Human Detail */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-[#F8FAFC]">
                  <BookOpen className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  <span>Currently Exploring</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {siteConfig.about.currentlyLearning}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-[#F8FAFC]">
                  <Coffee className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  <span>Offline</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {siteConfig.about.funDetail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
