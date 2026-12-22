import { DESKTOP } from '@/components/draft/screens';
import { WIREFRAMES } from '@/components/draft/wireframes';
import type { WorkCaseStudy } from '@/config';

type DrawingProps = {
  slug: WorkCaseStudy['slug'];
  /** Height in screenshot pixels, for frames that show less than the full screen. */
  height?: number;
};

/** A project's first screen as a line drawing on drafting paper. */
export function Drawing({ slug, height = DESKTOP.height }: DrawingProps) {
  const { boxes, bars, paths } = WIREFRAMES[slug];
  /* pathLength makes every line one unit long, so one rule in motion.css traces them all. */
  const line = { className: 'drawing-line', pathLength: 1 };

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${DESKTOP.width} ${height}`}
      className="size-full"
    >
      {bars.map(([left, top, right, bottom], index) => (
        <rect
          key={index}
          className="drawing-bar"
          style={{ '--order': index }}
          x={left}
          y={top}
          width={right - left}
          height={bottom - top}
          rx={2}
        />
      ))}
      {boxes.map(([left, top, right, bottom], index) => (
        <rect
          key={index}
          {...line}
          style={{ '--order': index }}
          x={left}
          y={top}
          width={right - left}
          height={bottom - top}
          rx={6}
        />
      ))}
      {paths.map((path, index) => (
        <path key={path} {...line} style={{ '--order': index }} d={path} />
      ))}
    </svg>
  );
}
