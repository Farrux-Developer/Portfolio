'use client';

import { Check, Copy } from 'lucide-react';
import { useCopyEmail } from '@/components/use-copy-email';
import { cn } from '@/lib/utils';

type CopyEmailButtonProps = {
  labels: { copy: string; copied: string; description: string };
};

export function CopyEmailButton({ labels }: CopyEmailButtonProps) {
  const { copied, copyEmail } = useCopyEmail();
  const Icon = copied ? Check : Copy;

  return (
    <div className="shrink-0">
      <button
        type="button"
        onClick={copyEmail}
        aria-label={copied ? labels.copied : labels.description}
        className="inline-flex size-11 items-center justify-center gap-2 rounded-xl border border-line-strong bg-card text-sm font-semibold sm:w-auto sm:px-4 lg:max-xl:w-11 lg:max-xl:px-0 transition-[border-color,transform] duration-200 hover:border-ink active:scale-95"
      >
        <Icon
          key={String(copied)}
          aria-hidden="true"
          className={cn('copy-icon size-4', copied && 'text-accent')}
        />
        {/* Both words take up the same place, so the button keeps its width.
            Only the icon shows where the address needs the room. */}
        <span className="hidden *:col-start-1 *:row-start-1 sm:grid lg:max-xl:hidden">
          <span className={cn(copied && 'invisible')}>{labels.copy}</span>
          <span className={cn(!copied && 'invisible')}>{labels.copied}</span>
        </span>
      </button>
      <span role="status" className="sr-only">
        {copied && labels.copied}
      </span>
    </div>
  );
}
