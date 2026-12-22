import { cn } from '@/lib/utils';

type DimensionProps = {
  /** The real width in pixels of the screen the line measures. */
  width: number;
  className?: string;
};

/** A dimension line, as on a technical drawing: |---- 1440 ----| */
export function Dimension({ width, className }: DimensionProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'dimension flex items-center gap-3 font-mono text-xs leading-none text-accent',
        className
      )}
    >
      <span className="dimension-rule origin-right" />
      {width}
      <span className="dimension-rule origin-left" />
    </div>
  );
}
