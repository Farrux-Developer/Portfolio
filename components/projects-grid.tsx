'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { pickLocale, type Project } from '@/config';
import { filterProjects, PROJECT_CATEGORIES, type ProjectFilter } from '@/lib/portfolio';
import { useLanguage } from '@/components/language-provider';
import { BrowserPreview } from '@/components/browser-preview';
import { GlowCard } from '@/components/aceternity/glow-card';
import { cn } from '@/lib/utils';

export function ProjectsGrid({ projects }: { projects: readonly Project[] }) {
  const { locale, t } = useLanguage();
  const [activeFilter, setActiveFilter] = React.useState<ProjectFilter>('All');
  const prefersReducedMotion = useReducedMotion();

  const filtered = React.useMemo(
    () => filterProjects(projects, activeFilter),
    [projects, activeFilter]
  );

  return (
    <div>
      {/* Segmented Category Filter Tabs with Framer Motion layoutId */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900/70"
      >
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = activeFilter === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(category)}
              className={cn(
                'relative shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                isActive
                  ? 'text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-[#F8FAFC]'
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 380, damping: 30 }
                  }
                  className="absolute inset-0 rounded-lg bg-indigo-600"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-slate-600 dark:text-slate-400" aria-live="polite">
        {t.projectsPage.showingPrefix}{' '}
        <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-[#F8FAFC]">
          {filtered.length}
        </span>{' '}
        {filtered.length === 1
          ? t.projectsPage.projectSingular
          : t.projectsPage.projectPlural}
      </p>

      {/* Balanced 2x2 Grid for 4 repositories */}
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {filtered.map((project, index) => (
          <motion.div
            key={project.slug}
            layout={!prefersReducedMotion}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex"
          >
            <GlowCard className="flex w-full flex-col justify-between p-6">
              <div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  aria-label={`${t.showcase.readCaseStudy}: ${project.title}`}
                >
                  <BrowserPreview project={project} priority={index < 2} />
                </Link>

                <div className="mt-5 flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <span className="text-indigo-600 dark:text-indigo-400">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pickLocale(project.role, locale)}</span>
                </div>

                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors duration-150 hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pickLocale(project.problemSummary, locale)}{' '}
                  {pickLocale(project.resultSummary, locale)}
                </p>

                <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-slate-200 pt-4 dark:border-slate-800">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400 dark:hover:text-violet-400"
                >
                  {t.showcase.readCaseStudy}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {project.liveUrl !== project.githubUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-[#F8FAFC]"
                  >
                    {t.showcase.liveDemo}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-[#F8FAFC]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
