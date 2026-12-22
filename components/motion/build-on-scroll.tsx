'use client';

import { useRef, type ReactNode } from 'react';
import { useScroll, useSpring } from 'motion/react';
import { BuildLine } from '@/components/motion/build-line';
import { useCssVariable } from '@/components/motion/use-css-variable';
import { cn } from '@/lib/utils';

type BuildOnScrollProps = {
  drawing: ReactNode;
  /** The finished screen. */
  children: ReactNode;
  className?: string;
};

/** Starts as a drawing. Scrolling pulls a line down that leaves the real screen behind it. */
export function BuildOnScroll({ drawing, children, className }: BuildOnScrollProps) {
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ['start 0.8', 'center 0.5'],
  });
  const built = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.6 });
  useCssVariable(stage, '--built', built);

  return (
    <div
      ref={stage}
      data-axis="y"
      className={cn('build-stage build-on-scroll', className)}
    >
      {children}
      <BuildLine drawing={drawing} />
    </div>
  );
}
