import type { ComponentProps, ElementType } from 'react';
import { cn } from '@/lib/utils';

type CardProps<T extends ElementType> = { as?: T } & Omit<ComponentProps<T>, 'as'>;

export function Card<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: CardProps<T>) {
  const Tag: ElementType = as ?? 'div';
  return (
    <Tag
      className={cn(
        'relative rounded-3xl border border-line bg-card p-6 text-ink shadow-card sm:p-8',
        className
      )}
      {...props}
    />
  );
}
