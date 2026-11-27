import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { siteConfig } from '@/config';
import { getAdjacentProjects, getProjectBySlug } from '@/lib/portfolio';
import { BrowserPreview } from '@/components/browser-preview';

export function generateStaticParams() {
  return siteConfig.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(siteConfig.projects, slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} · ${siteConfig.name}`,
      description: project.summary,
      type: 'article',
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(siteConfig.projects, slug);

  if (!project) {
    notFound();
  }

  const { next } = getAdjacentProjects(siteConfig.projects, project.slug);

  return (
    <article className="py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all projects
        </Link>

        {/* 1. Hero */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
          </div>

          <h1 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-[#F8FAFC]">
            {project.title}
          </h1>

          <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {project.summary}
          </p>

          <ul aria-label="Technology stack" className="mt-6 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              Live Demo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-500/40 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:text-indigo-300"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              View Repository
            </a>
          </div>
        </header>

        {/* Browser Preview */}
        <div className="mt-10">
          <BrowserPreview project={project} priority />
        </div>

        {/* Quantitative Metrics Strip */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {metric.label}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-950 dark:text-[#F8FAFC]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        {/* Case study narrative */}
        <div className="mt-16 space-y-14">
          {/* 2. The Problem */}
          <section aria-labelledby="problem-heading">
            <h2
              id="problem-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]"
            >
              The Problem
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {project.caseStudy.problem}
            </p>
          </section>

          {/* 3. The Approach */}
          <section aria-labelledby="approach-heading">
            <h2
              id="approach-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]"
            >
              The Approach & Trade-offs
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {project.caseStudy.approach}
            </p>
            <ul className="mt-6 space-y-3">
              {project.caseStudy.tradeoffs.map((tradeoff, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400"
                  >
                    0{idx + 1}.
                  </span>
                  <span>{tradeoff}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. The Build */}
          <section aria-labelledby="build-heading">
            <h2
              id="build-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]"
            >
              The Build
            </h2>
            <div className="mt-6 space-y-8">
              {project.caseStudy.buildDetails.map((detail) => (
                <div
                  key={detail.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                    {detail.title}
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {detail.description}
                  </p>
                  {detail.code && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                      <div className="border-b border-slate-800 px-4 py-2 font-mono text-xs text-slate-400">
                        {detail.code.filename}
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-slate-200">
                        <code>{detail.code.snippet}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 5. The Result */}
          <section aria-labelledby="result-heading">
            <h2
              id="result-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]"
            >
              The Result & What I Learned
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {project.caseStudy.result}
            </p>
            <div className="mt-6 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6 dark:border-indigo-500/30 dark:bg-indigo-950/20">
              <p className="text-xs font-semibold tracking-wide text-indigo-600 dark:text-indigo-400">
                Key Takeaway
              </p>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {project.caseStudy.learnings}
              </p>
            </div>
          </section>
        </div>

        {/* 6. Next Project Navigation */}
        {next && (
          <nav
            aria-label="Next case study"
            className="mt-16 border-t border-slate-200 pt-10 dark:border-slate-800"
          >
            <Link
              href={`/projects/${next.slug}`}
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Next Case Study
                </span>
                <p className="mt-1 font-display text-xl font-bold text-slate-950 transition-colors group-hover:text-indigo-600 dark:text-[#F8FAFC] dark:group-hover:text-indigo-400">
                  {next.title}
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-indigo-500"
                aria-hidden="true"
              />
            </Link>
          </nav>
        )}
      </div>
    </article>
  );
}
