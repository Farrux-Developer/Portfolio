import { useId } from 'react';
import { cn } from '@/lib/utils';

export function AnimatedGridPattern({ className }: { className?: string }) {
  const patternId = useId();

  return (
    <svg
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full stroke-slate-900/[0.04] dark:stroke-slate-100/[0.04] [mask-image:radial-gradient(640px_circle_at_center,white,transparent)]',
        className
      )}
    >
      <defs>
        <pattern
          id={patternId}
          width={48}
          height={48}
          patternUnits="userSpaceOnUse"
          x={-1}
          y={-1}
        >
          <path d="M.5 48V.5H48" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${patternId})`} />
    </svg>
  );
}
