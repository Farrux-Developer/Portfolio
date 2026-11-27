'use client';

import * as React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/config';
import { filterProjects, PROJECT_CATEGORIES, type ProjectFilter } from '@/lib/portfolio';
import { BrowserPreview } from '@/components/browser-preview';
import { cn } from '@/lib/utils';

export function ProjectsGrid({ projects }: { projects: readonly Project[] }) {
  const [activeFilter, setActiveFilter] = React.useState<ProjectFilter>('All');
  const prefersReducedMotion = useReducedMotion();

  const filtered = React.useMemo(
    () => filterProjects(projects, activeFilter),
    [projects, activeFilter]
  );

  return (
    <div>
      {/* Segmented Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-900/60"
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
                'relative shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                isActive
                  ? 'text-white'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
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
                  className="absolute inset-0 rounded-lg bg-[#4F46E5]"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
        Showing <span className="tabular-nums font-medium text-slate-900 dark:text-slate-200">{filtered.length}</span>{' '}
        {filtered.length === 1 ? 'project' : 'projects'}
      </p>

      {/* Filterable Grid */}
      <motion.div
        layout={!prefersReducedMotion}
        className="mt-8 grid gap-8 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              key={project.slug}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  aria-label={`Open case study for ${project.title}`}
                >
                  <BrowserPreview project={project} />
                </Link>

                <div className="mt-5 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.role}</span>
                </div>

                <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.problemSummary} {project.resultSummary}
                </p>

                <ul aria-label="Tech stack" className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                >
                  Case Study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  Live
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  Code
                </a>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
