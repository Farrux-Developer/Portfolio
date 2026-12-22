import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from '@/components/link';
import { RisingHeading } from '@/components/motion/rising-heading';
import { MovingIcon } from '@/components/ui/moving-icon';
import { cn } from '@/lib/utils';

type PageHeaderProps = {
  /** A short line above the title, such as a category and year. */
  note?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  back?: { href: string; label: string };
  /** A picture beside the text, or right under the title on small screens. */
  figure?: ReactNode;
  /** Buttons and links under the lead. */
  children?: ReactNode;
};

/** The top of every page except home, on the same drafting paper as the hero. */
export function PageHeader({
  note,
  title,
  lead,
  back,
  figure,
  children,
}: PageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden bg-paper pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div aria-hidden="true" className="drafting-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="glow -top-[34rem] right-[-10%] -z-10" />
      <div className="shell">
        {back && (
          <Link
            href={back.href}
            className="mb-10 inline-flex min-h-9 items-center gap-2 text-sm font-medium text-soft transition-colors hover:text-ink"
          >
            <MovingIcon icon={ArrowLeft} to="left" />
            {back.label}
          </Link>
        )}
        <div
          className={cn(
            figure &&
              'grid gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-12 lg:gap-y-0 xl:gap-x-16'
          )}
        >
          <div className="lg:self-end">
            {note && <p className="mb-4 font-mono text-sm text-faint">{note}</p>}
            <RisingHeading
              as="h1"
              data-shown
              className="max-w-4xl text-display font-bold text-ink"
            >
              {title}
            </RisingHeading>
          </div>
          {figure && <div className="lg:col-start-2 lg:row-span-2 lg:self-center">{figure}</div>}
          <div>
            {lead && (
              <div
                data-reveal="rise"
                data-shown
                style={{ '--order': 2 }}
                className="mt-6 max-w-[62ch] text-lead text-soft"
              >
                {lead}
              </div>
            )}
            {children && (
              <div
                data-reveal="rise"
                data-shown
                style={{ '--order': 3 }}
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
