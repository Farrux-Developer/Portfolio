'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import { siteConfig, pickLocale } from '@/config';
import { getFeaturedProjects } from '@/lib/portfolio';
import { useLanguage } from '@/components/language-provider';
import { BrowserPreview } from '@/components/browser-preview';
import { Reveal } from '@/components/motion-primitives';
import { GlowCard } from '@/components/aceternity/glow-card';
import { Button } from '@/components/ui/button';

export function SelectedProjects() {
  const { locale, t } = useLanguage();
  const featured = getFeaturedProjects(siteConfig.projects, 3);

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="border-t border-slate-200/80 bg-white py-24 lg:py-32 dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-400">
              {t.showcase.kicker}
            </p>
            <h2
              id="selected-work-heading"
              className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-[#F8FAFC]"
            >
              {t.showcase.headingBefore}
              <span className="bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
                {t.showcase.headingGradient}
              </span>
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {t.showcase.subheading}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 space-y-12">
          {featured.map((project, index) => {
            const isFlipped = index % 2 === 1;
            return (
              <Reveal key={project.slug} delay={0.04}>
                <GlowCard className="p-6 sm:p-8 lg:p-10">
                  <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Browser-chrome screenshot frame (alternates left/right on desktop) */}
                    <div
                      className={
                        isFlipped ? 'lg:order-1 lg:col-span-6' : 'lg:order-2 lg:col-span-6'
                      }
                    >
                      <Link
                        href={`/projects/${project.slug}`}
                        className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                        aria-label={`${t.showcase.readCaseStudy}: ${project.title}`}
                      >
                        <BrowserPreview project={project} priority={index === 0} />
                      </Link>
                    </div>

                    {/* Narrative: Title, Problem -> Result 2-sentence summary, stack & links */}
                    <div
                      className={
                        isFlipped ? 'lg:order-2 lg:col-span-6' : 'lg:order-1 lg:col-span-6'
                      }
                    >
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <span className="text-indigo-600 dark:text-indigo-400">
                          {project.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{pickLocale(project.role, locale)}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-[#F8FAFC]">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="transition-colors duration-150 hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                        {pickLocale(project.subtitle, locale)}
                      </p>

                      {/* Focused 2-sentence Problem + Result narrative */}
                      <div className="mt-5 space-y-3 border-l-2 border-indigo-500/40 pl-4 text-sm leading-relaxed sm:text-base">
                        <p className="text-slate-600 dark:text-slate-300">
                          <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                            {t.showcase.problemLabel}:{' '}
                          </span>
                          {pickLocale(project.problemSummary, locale)}
                        </p>
                        <p className="text-slate-600 dark:text-slate-300">
                          <span className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                            {t.showcase.resultLabel}:{' '}
                          </span>
                          {pickLocale(project.resultSummary, locale)}
                        </p>
                      </div>

                      {/* Architectural capabilities */}
                      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                        {project.capabilities.slice(0, 4).map((cap, cIdx) => (
                          <li
                            key={cIdx}
                            className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500"
                              aria-hidden="true"
                            />
                            <span>{pickLocale(cap, locale)}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech stack */}
                      <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>

                      {/* Links: Case Study, Live Demo, GitHub */}
                      <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                        <Button asChild size="sm">
                          <Link href={`/projects/${project.slug}`}>
                            <span>{t.showcase.readCaseStudy}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </Button>

                        {project.liveUrl !== project.githubUrl && (
                          <Button asChild variant="secondary" size="sm">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <span>{t.showcase.liveDemo}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </Button>
                        )}

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-slate-600 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-300 dark:hover:text-indigo-400"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.showcase.viewGithub}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Button asChild variant="secondary" size="lg">
            <Link href="/projects">
              <span>{t.showcase.viewAllProjects}</span>
              <ArrowRight className="h-4 w-4 text-indigo-500" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
