'use client';

import * as React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { siteConfig } from '@/config';
import { Reveal } from '@/components/motion-primitives';

export function ExperienceTimeline() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.6'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      aria-labelledby="experience-heading"
      className="border-t border-slate-200/70 py-24 lg:py-32 dark:border-slate-800/70"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="experience-heading"
              className="text-balance font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F8FAFC]"
            >
              Experience
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Measurable delivery across full-stack platforms, billing pipelines, and frontend architecture.
            </p>
          </div>
        </Reveal>

        <div ref={containerRef} className="relative mt-14 pl-8 sm:pl-10">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-px bg-slate-200 dark:bg-slate-800"
          />

          {/* Scroll-animated progress line */}
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { scaleY, originY: 0 }}
            className="absolute bottom-2 left-3 top-2 w-px bg-gradient-to-b from-[#4F46E5] to-[#7C3AED]"
          />

          <div className="space-y-10">
            {siteConfig.experience.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article className="relative rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/40 sm:p-7 dark:border-slate-800 dark:bg-slate-900/60">
                  {/* Timeline marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-8 h-3 w-3 rounded-full border-2 border-[#4F46E5] bg-slate-50 sm:-left-[33px] dark:bg-[#0F172A]"
                  />

                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                        {item.company} · {item.location}
                      </p>
                    </div>
                    <p className="shrink-0 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                      {item.period}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.achievements.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
