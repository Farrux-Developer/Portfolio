'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Coffee,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Terminal,
} from 'lucide-react';
import { siteConfig, pickLocale, type Project } from '@/config';
import type { BlogPostMeta } from '@/lib/blog';
import { useLanguage } from '@/components/language-provider';
import { ProjectsGrid } from '@/components/projects-grid';
import { BrowserPreview } from '@/components/browser-preview';
import { ContactForm } from '@/components/contact-form';
import { GlowCard } from '@/components/aceternity/glow-card';
import { Button } from '@/components/ui/button';

const PORTRAIT_BLUR =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiMwRjE3MkEiLz48L3N2Zz4=';

export function ProjectsCatalogView({ projects }: { projects: readonly Project[] }) {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl">
          <h1 className="text-balance font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-[#F8FAFC]">
            {t.projectsPage.heading}
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {t.projectsPage.subheading}
          </p>
        </header>

        <div className="mt-10">
          <ProjectsGrid projects={projects} />
        </div>
      </div>
    </section>
  );
}

export function CaseStudyView({
  project,
  nextProject,
}: {
  project: Project;
  nextProject: Project | null;
}) {
  const { locale, t } = useLanguage();

  return (
    <article className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.projectsPage.backToAll}
        </Link>

        {/* 1. Hero: Title, one-line summary, role, year, stack, live/GitHub links */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
            <span className="text-indigo-600 dark:text-indigo-400">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{pickLocale(project.role, locale)}</span>
          </div>

          <h1 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-[#F8FAFC]">
            {project.title} — {pickLocale(project.subtitle, locale)}
          </h1>

          <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {pickLocale(project.summary, locale)}
          </p>

          <ul aria-label="Technology stack" className="mt-6 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            {project.liveUrl !== project.githubUrl && (
              <Button asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  {t.showcase.liveDemo}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            )}
            <Button asChild variant="secondary">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" aria-hidden="true" />
                {t.showcase.viewGithub}
              </a>
            </Button>
          </div>
        </header>

        <div className="mt-10">
          <BrowserPreview project={project} priority />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.value + metric.label.us}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {pickLocale(metric.label, locale)}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-[#F8FAFC]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 space-y-14">
          {/* 2. The Problem */}
          <section aria-labelledby="problem-heading">
            <h2
              id="problem-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-[#F8FAFC]"
            >
              {t.projectsPage.problemHeading}
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {pickLocale(project.caseStudy.problem, locale)}
            </p>
          </section>

          {/* 3. The Approach & Trade-offs */}
          <section aria-labelledby="approach-heading">
            <h2
              id="approach-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-[#F8FAFC]"
            >
              {t.projectsPage.approachHeading}
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {pickLocale(project.caseStudy.approach, locale)}
            </p>
            <ul className="mt-6 space-y-3">
              {project.caseStudy.tradeoffs.map((tradeoff, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400"
                  >
                    0{idx + 1}.
                  </span>
                  <span className="max-w-[65ch]">{pickLocale(tradeoff, locale)}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 4. The Build */}
          <section aria-labelledby="build-heading">
            <h2
              id="build-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-[#F8FAFC]"
            >
              {t.projectsPage.buildHeading}
            </h2>
            <div className="mt-6 space-y-6">
              {project.caseStudy.buildDetails.map((detail, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {pickLocale(detail.title, locale)}
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {pickLocale(detail.description, locale)}
                  </p>
                  {detail.code && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]">
                      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2 font-mono text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1.5 text-slate-300">
                          <Code2 className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                          {detail.code.filename}
                        </span>
                        <span>{detail.code.language}</span>
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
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
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-[#F8FAFC]"
            >
              {t.projectsPage.resultHeading}
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {pickLocale(project.caseStudy.result, locale)}
            </p>
            <div className="mt-6 rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-6 dark:bg-indigo-950/20">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {t.projectsPage.takeawayLabel}
              </p>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {pickLocale(project.caseStudy.learnings, locale)}
              </p>
            </div>
          </section>
        </div>

        {/* 6. Next Project Navigation */}
        {nextProject && (
          <nav
            aria-label="Next case study"
            className="mt-16 border-t border-slate-200 pt-10 dark:border-slate-800"
          >
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              <GlowCard className="flex items-center justify-between p-6">
                <div>
                  <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                    {t.projectsPage.nextCaseStudy}
                  </span>
                  <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {nextProject.title} — {pickLocale(nextProject.subtitle, locale)}
                  </p>
                </div>
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-indigo-500"
                  aria-hidden="true"
                />
              </GlowCard>
            </Link>
          </nav>
        )}
      </div>
    </article>
  );
}

export function AboutView() {
  const { locale, t } = useLanguage();

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-[#0F172A]">
                <Image
                  src={siteConfig.about.photoUrl}
                  alt="Farrux — Full-Stack Web Architect"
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
              <Button asChild size="lg" className="flex-1">
                <a href={siteConfig.resumeUrl} download="Farrux-CV.pdf">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t.aboutPage.downloadResume}
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/contact">
                  {t.aboutPage.contactLink}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400">
              {t.aboutPage.kicker}
            </p>
            <h1 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-[#F8FAFC]">
              {pickLocale(siteConfig.about.headline, locale)}
            </h1>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {siteConfig.about.bio.map((paragraph, idx) => (
                <p key={idx} className="max-w-[65ch]">
                  {pickLocale(paragraph, locale)}
                </p>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900/60">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                {t.aboutPage.philosophyTitle}
              </h2>
              <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {pickLocale(siteConfig.about.techPhilosophy, locale)}
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {siteConfig.about.values.map((val, idx) => (
                <GlowCard key={idx} className="p-5">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {pickLocale(val.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {pickLocale(val.description, locale)}
                  </p>
                </GlowCard>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <GlowCard className="p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  <BookOpen className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  <span>{t.aboutPage.learningTitle}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pickLocale(siteConfig.about.currentlyLearning, locale)}
                </p>
              </GlowCard>

              <GlowCard className="p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  <Coffee className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  <span>{t.aboutPage.offlineTitle}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pickLocale(siteConfig.about.funDetail, locale)}
                </p>
              </GlowCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BlogListView({ posts }: { posts: BlogPostMeta[] }) {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl">
          <h1 className="text-balance font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-[#F8FAFC]">
            {t.blogPage.heading}
          </h1>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {t.blogPage.subheading}
          </p>
        </header>

        <div className="mt-12 space-y-6">
          {posts.map((post) => (
            <GlowCard key={post.slug} className="p-6 sm:p-8">
              <article>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <span className="text-indigo-600 dark:text-indigo-400">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.date} className="tabular-nums">
                    {post.date}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {post.readingTimeMinutes} {t.blogPage.minRead}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {post.summary}
                </p>

                <div className="mt-5">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-violet-600 dark:text-indigo-400 dark:hover:text-violet-400"
                  >
                    {t.blogPage.readArticle}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogBackLink() {
  const { t } = useLanguage();
  return (
    <Link
      href="/blog"
      className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      {t.blogPage.backToAll}
    </Link>
  );
}

export function ContactView({ initialSpec = '' }: { initialSpec?: string }) {
  const { t } = useLanguage();

  return (
    <section className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-400">
              {t.contactPage.kicker}
            </p>
            <h1 className="mt-3 text-balance font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-[#F8FAFC]">
              {t.contactPage.heading}
            </h1>
            <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {t.contactPage.subheading}
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.contactPage.directEmail}
                </p>
                <a
                  href={siteConfig.socials.email}
                  className="mt-1 inline-flex items-center gap-2 font-mono text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.contactPage.locationLabel}
                </p>
                <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-slate-100">
                  <MapPin className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  {siteConfig.location} · {siteConfig.availability}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-500/60 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-500/60 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={siteConfig.socials.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-indigo-500/60 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Telegram
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm initialSpec={initialSpec} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function NotFoundView() {
  const { t } = useLanguage();

  return (
    <section className="flex min-h-[70vh] items-center justify-center py-20">
      <div className="mx-auto max-w-xl px-4 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-indigo-400">
          <Terminal className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          {t.notFound.kicker}
        </p>
        <h1 className="mt-3 text-balance font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-[#F8FAFC]">
          {t.notFound.heading}
        </h1>
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
          {t.notFound.body}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t.notFound.homeCta}
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="/projects">{t.notFound.projectsCta}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
