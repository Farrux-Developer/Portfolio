import type { ReactNode } from 'react';
import type { WorkCaseStudy } from '@/config';
import { screenshotFiles, type Device } from '@/lib/screenshots';
import { cn } from '@/lib/utils';

/*
 * The same on every page, so the browser picks the same file everywhere and has
 * it at hand when a screen moves from one page to the next.
 */
const SIZES = {
  desktop: '(max-width: 1024px) 94vw, 700px',
  mobile: '(max-width: 1024px) 20vw, 150px',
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
  device: Device;
  alt: string;
  priority?: boolean;
};

/**
 * Fills its positioned parent, anchored to the top of the page. The files are
 * ready-made in every size, because hosted image services have quotas, and once
 * those are used up the pictures disappear.
 */
export function Screenshot({ project, device, alt, priority }: ScreenshotProps) {
  const sourceSet = (format: 'avif' | 'webp') =>
    screenshotFiles(project.slug, device, format)
      .map(({ src, width }) => `${src} ${width}w`)
      .join(', ');

  return (
    <picture>
      <source type="image/avif" srcSet={sourceSet('avif')} sizes={SIZES[device]} />
      <img
        src={screenshotFiles(project.slug, device, 'webp').at(-1)!.src}
        srcSet={sourceSet('webp')}
        sizes={SIZES[device]}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        draggable={false}
        className="absolute inset-0 size-full object-cover object-top"
      />
    </picture>
  );
}

/** "https://kinora-gilt.vercel.app/" → "kinora-gilt.vercel.app" */
export function addressOf(url: string): string {
  return new URL(url).host;
}
