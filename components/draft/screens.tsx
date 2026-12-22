import type { ReactNode } from 'react';
import Image from 'next/image';
import type { WorkCaseStudy } from '@/config';
import { cn } from '@/lib/utils';

/** Every project screenshot was taken at these sizes. */
export const DESKTOP = { width: 1440, height: 900 } as const;
export const PHONE = { width: 390, height: 844 } as const;

/*
 * The same on every page, so the browser picks the same file everywhere and has
 * it at hand when a screen moves from one page to the next.
 */
const SIZES = {
  desktop: '(max-width: 1024px) 94vw, 700px',
  phone: '(max-width: 1024px) 20vw, 150px',
};

type ScreenProps = { children: ReactNode; className?: string };

export function DesktopFrame({
  address,
  children,
  className,
}: ScreenProps & { address: string }) {
  return (
    <div
      data-screen="desktop"
      className={cn(
        'overflow-hidden rounded-2xl border border-line-strong bg-card shadow-raised',
        className
      )}
    >
      <p className="border-b border-line px-4 py-2 font-mono text-xs text-faint">
        {address}
      </p>
      {children}
    </div>
  );
}

export function PhoneFrame({ children, className }: ScreenProps) {
  return (
    <div
      data-screen="phone"
      className={cn(
        'relative aspect-[390/844] overflow-hidden rounded-[1.4rem] border-[5px] border-zinc-950 bg-zinc-950 shadow-raised ring-1 ring-line-strong sm:rounded-[1.75rem] sm:border-[6px]',
        className
      )}
    >
      {children}
    </div>
  );
}

type ScreenshotProps = {
  project: WorkCaseStudy;
  device: 'desktop' | 'phone';
  alt: string;
  priority?: boolean;
};

/** Fills its positioned parent, anchored to the top of the page. */
export function Screenshot({ project, device, alt, priority }: ScreenshotProps) {
  return (
    <Image
      src={device === 'desktop' ? project.desktopImage : project.mobileImage}
      alt={alt}
      fill
      sizes={SIZES[device]}
      priority={priority}
      fetchPriority={priority ? 'high' : 'auto'}
      className="object-cover object-top"
    />
  );
}

/** "https://kinora-gilt.vercel.app/" → "kinora-gilt.vercel.app" */
export function addressOf(url: string): string {
  return new URL(url).host;
}
