'use client';

import { Quote } from 'lucide-react';
import { siteConfig, pickLocale } from '@/config';
import { useLanguage } from '@/components/language-provider';
import { Reveal } from '@/components/motion-primitives';
import { GlowCard } from '@/components/aceternity/glow-card';

export function TestimonialsSection() {
  const { locale, t } = useLanguage();

  if (!siteConfig.testimonials.length) {
    return null;
  }

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-slate-200/80 bg-slate-50/70 py-24 lg:py-32 dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="testimonials-heading"
              className="text-balance font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-[#F8FAFC]"
            >
              {t.testimonials.heading}
            </h2>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {t.testimonials.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {siteConfig.testimonials.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <GlowCard className="h-full p-7">
                <figure className="flex h-full flex-col justify-between">
                  <div>
                    <Quote className="h-5 w-5 text-indigo-500" aria-hidden="true" />
                    <blockquote className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-700 dark:text-slate-200">
                      “{pickLocale(item.quote, locale)}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
                    <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {item.author}
                    </span>
                    <span className="block text-slate-500 dark:text-slate-400">
                      {pickLocale(item.role, locale)} · {item.organization}
                    </span>
                  </figcaption>
                </figure>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
