import type { ReactNode } from 'react';
import { RisingHeading } from '@/components/motion/rising-heading';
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
  as,
  children,
  lead,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <RisingHeading as={as} id={id} className="text-title font-bold text-ink">
        {children}
      </RisingHeading>
      {lead && (
        <p
          data-reveal="rise"
          style={{ '--order': 2 }}
          className="mt-5 max-w-[60ch] text-lead text-soft"
        >
          {lead}
        </p>
      )}
    </div>
  );
}
