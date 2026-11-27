import Image from 'next/image';
import { Lock } from 'lucide-react';
import type { Project } from '@/config';

const BLUR_DATA_URL =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjUiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjUiIGZpbGw9IiMwQjExMjAiLz48L3N2Zz4=';

export function BrowserPreview({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const hostLabel = `${project.slug}.farrux.dev`;

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/40 dark:border-slate-800 dark:bg-slate-900/60">
      {/* Browser chrome top bar */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/90 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950/80">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>
        <div className="flex items-center gap-1.5 rounded-md border border-slate-200/80 bg-white px-3 py-1 text-xs font-mono text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          <Lock className="h-3 w-3 text-indigo-500" aria-hidden="true" />
          <span className="truncate max-w-[180px] sm:max-w-[240px]">{hostLabel}</span>
        </div>
        <div className="w-10" aria-hidden="true" />
      </div>

      {/* Optimized Next/Image with blur placeholder */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1120]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1200}
          height={750}
          priority={priority}
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}
