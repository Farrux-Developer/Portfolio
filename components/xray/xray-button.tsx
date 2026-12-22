'use client';

import type { ReactNode } from 'react';
import { useXray } from '@/components/xray/use-xray';
import { toggleXray } from '@/lib/xray';
import { cn } from '@/lib/utils';

/** Shows the page as a drawing. The key only appears where there is likely a keyboard. */
export function XrayButton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={useXray()}
      onClick={toggleXray}
      className={cn(
        'inline-flex min-h-9 items-center gap-2.5 text-left text-soft transition-colors hover:text-ink',
        className
      )}
    >
      <kbd
        aria-hidden="true"
        className="hidden size-6 shrink-0 place-items-center rounded-md border border-line-strong bg-card font-mono text-xs font-medium text-ink shadow-card hover-device:grid"
      >
        X
      </kbd>
      {children}
    </button>
  );
}
