import type { WorkCaseStudy } from '@/config';

/** Screenshot sizes in CSS pixels. The files in public/images/work have the same size. */
export const DESKTOP = { width: 1440, height: 900 } as const;
export const PHONE = { width: 390, height: 844 } as const;

export type Device = 'desktop' | 'mobile';

/** The copies `bun run images` makes next to each original. */
export const SMALLER_WIDTHS: Record<Device, number[]> = {
  desktop: [750, 1120],
  mobile: [240],
};

/** Every file of one screenshot, from small to large. */
export function screenshotFiles(
  slug: WorkCaseStudy['slug'],
  device: Device,
  format: 'avif' | 'webp'
): { src: string; width: number }[] {
  const name = `/images/work/${slug}-${device}`;
  const original = device === 'desktop' ? DESKTOP : PHONE;

  return [
    ...SMALLER_WIDTHS[device].map((width) => ({ src: `${name}-${width}.${format}`, width })),
    { src: `${name}.${format}`, width: original.width },
  ];
}
