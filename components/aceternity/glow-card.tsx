import * as React from 'react';
import { cn } from '@/lib/utils';

export function GlowCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'group/card relative rounded-2xl border border-slate-200 bg-white transition-all duration-150 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-[0_12px_32px_-12px_rgba(79,70,229,0.28)] dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-indigo-500/60 dark:hover:shadow-[0_12px_36px_-12px_rgba(124,58,237,0.32)]',
        className
      )}
    >
      {children}
    </div>
  );
}
