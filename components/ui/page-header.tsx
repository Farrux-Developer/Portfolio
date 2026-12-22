import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { RisingHeading } from '@/components/motion/rising-heading';
import { MovingIcon } from '@/components/ui/moving-icon';

type PageHeaderProps = {
  /** A short line above the title, such as a category and year. */
  note?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  back?: { href: string; label: string };
  /** Buttons and links under the lead. */
  children?: ReactNode;
};

/** The top of every page except home, on the same drafting paper as the hero. */
export function PageHeader({ note, title, lead, back, children }: PageHeaderProps) {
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
        {note && <p className="mb-4 font-mono text-sm text-faint">{note}</p>}
        <RisingHeading
          as="h1"
          data-shown
          className="max-w-4xl text-display font-bold text-ink"
        >
          {title}
        </RisingHeading>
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
    </header>
  );
}
