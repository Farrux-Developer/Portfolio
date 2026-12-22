import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const DIRECTIONS = {
  right: [1, 0],
  left: [-1, 0],
  down: [0, 1],
  'up-right': [1, -1],
} as const;

type MovingIconProps = {
  icon: LucideIcon;
  /** Which way the icon leaves. Its copy follows from the opposite side. */
  to?: keyof typeof DIRECTIONS;
  className?: string;
};

/** Hovering or focusing the surrounding link or button sends the icon off. */
export function MovingIcon({ icon: Icon, to = 'right', className }: MovingIconProps) {
  const [x, y] = DIRECTIONS[to];

  return (
    <span
      aria-hidden="true"
      className={cn('moving-icon size-4', className)}
      style={{ '--dx': x, '--dy': y } as React.CSSProperties}
    >
      <Icon />
      <Icon />
    </span>
  );
}
