import Image from 'next/image';
import { Lock } from 'lucide-react';
import type { Project } from '@/config';

const BLUR_DATA_URL =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjUiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjUiIGZpbGw9IiMwRjE3MkEiLz48L3N2Zz4=';

export function BrowserPreview({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const displayUrl = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-[0_10px_28px_-12px_rgba(79,70,229,0.28)] dark:border-slate-800 dark:bg-[#0F172A] dark:hover:border-indigo-500/60">
      {/* Browser chrome top bar */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900/90">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>
        <div className="flex min-w-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-[#0F172A] dark:text-slate-400">
          <Lock className="h-3 w-3 shrink-0 text-indigo-500" aria-hidden="true" />
          <span className="max-w-[160px] truncate sm:max-w-[260px]">{displayUrl}</span>
        </div>
        <div className="w-8 shrink-0" aria-hidden="true" />
      </div>

      {/* Optimized Next/Image with blur placeholder and lazy loading below the fold */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F172A]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1200}
          height={750}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}
