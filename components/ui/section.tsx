import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

type SectionProps = ComponentProps<'section'> & {
  /** `sheet` lies over the section before it; `ink` is a dark inset panel. */
  tone?: 'paper' | 'sheet' | 'ink';
};

export function Section({ tone = 'paper', className, children, ...props }: SectionProps) {
  if (tone === 'ink') {
    return (
      <section className={cn('bg-paper px-2 sm:px-4', className)} {...props}>
        <div
          data-tone="ink"
          className="settles relative isolate overflow-hidden rounded-[2rem] border border-line bg-paper py-20 text-ink sm:rounded-[2.75rem] sm:py-28"
        >
          <div aria-hidden="true" className="drafting-grid absolute inset-0 -z-10" />
          <div className="shell">{children}</div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={cn(
        'relative py-20 sm:py-28',
        tone === 'sheet' ? 'sheet-edge bg-sheet' : 'bg-paper',
        className
      )}
      {...props}
    >
      <div className="shell">{children}</div>
    </section>
  );
}
