import type { Metadata } from 'next';
import { siteConfig } from '@/config';
import { ProjectsGrid } from '@/components/projects-grid';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected full-stack platforms, frontend workflow engines, and open-source developer tools built by Farrux.',
};

export default function ProjectsPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-2xl">
          <h1 className="text-balance font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-[#F8FAFC]">
            Projects & Case Studies
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Filter by architecture layer to inspect problem statements, trade-offs, and production metrics.
          </p>
        </header>

        <div className="mt-10">
          <ProjectsGrid projects={siteConfig.projects} />
        </div>
      </div>
    </section>
  );
}
