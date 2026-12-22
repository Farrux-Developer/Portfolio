import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  id?: string;
  as?: 'h1' | 'h2';
  children: ReactNode;
  lead?: ReactNode;
  className?: string;
};

export function SectionHeading({
  id,
  as: Tag = 'h2',
  children,
  lead,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <Tag id={id} className="text-title font-bold text-ink">
        {children}
      </Tag>
      {lead && <p className="mt-5 max-w-[60ch] text-lead text-soft">{lead}</p>}
    </div>
  );
}
