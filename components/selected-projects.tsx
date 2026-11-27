import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { siteConfig } from '@/config';
import { getFeaturedProjects } from '@/lib/portfolio';
import { BrowserPreview } from '@/components/browser-preview';
import { Reveal } from '@/components/motion-primitives';

export function SelectedProjects() {
  const featured = getFeaturedProjects(siteConfig.projects, 3);

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="selected-work-heading"
                className="text-balance font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F8FAFC]"
              >
                Selected Work
              </h2>
              <p className="mt-3 max-w-[60ch] text-base text-slate-600 dark:text-slate-300">
                Production systems and open-source tools built to cut latency, eliminate manual errors, and ship reliably.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              View all projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-16 space-y-24">
          {featured.map((project, index) => {
            const isFlipped = index % 2 === 1;

            return (
              <Reveal key={project.slug} delay={0.05}>
                <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* Browser-chrome screenshot column */}
                  <div
                    className={
                      isFlipped ? 'lg:col-span-7 lg:order-2' : 'lg:col-span-7 lg:order-1'
                    }
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                      aria-label={`Read case study for ${project.title}`}
                    >
                      <BrowserPreview project={project} priority={index === 0} />
                    </Link>
                  </div>

                  {/* Details column */}
                  <div
                    className={
                      isFlipped ? 'lg:col-span-5 lg:order-1' : 'lg:col-span-5 lg:order-2'
                    }
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.role}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:hover:text-indigo-400"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.problemSummary} {project.resultSummary}
                    </p>

                    {/* Clean rectangular tech chips */}
                    <ul
                      aria-label="Technologies used"
                      className="mt-6 flex flex-wrap gap-2"
                    >
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {/* Actions */}
                    <div className="mt-7 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
                      >
                        Read Case Study
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-300 dark:hover:text-white"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-300 dark:hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        GitHub
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
