import { cn } from '@/lib/utils';

export function Spotlight({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-x-0 -top-24 mx-auto h-[420px] max-w-4xl rounded-full bg-gradient-to-tr from-indigo-600/18 via-violet-600/14 to-transparent blur-3xl dark:from-indigo-500/22 dark:via-violet-500/16',
        className
      )}
    />
  );
}
