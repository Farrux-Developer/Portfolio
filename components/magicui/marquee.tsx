'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = true,
  children,
}: {
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'group relative flex w-full overflow-hidden [--duration:34s] [--gap:1rem]',
        className
      )}
    >
      {[0, 1].map((dupIdx) => (
        <div
          key={dupIdx}
          aria-hidden={dupIdx === 1}
          className={cn(
            'flex shrink-0 items-center justify-around gap-[var(--gap)] pr-[var(--gap)] animate-marquee motion-reduce:animate-none',
            reverse && '[animation-direction:reverse]',
            pauseOnHover && 'group-hover:[animation-play-state:paused]'
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
