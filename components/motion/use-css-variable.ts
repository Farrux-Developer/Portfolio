import type { RefObject } from 'react';
import { useMotionValueEvent, type MotionValue } from 'motion/react';

/** Hands a motion value to CSS on every frame, without rendering anything in React. */
export function useCssVariable(
  element: RefObject<HTMLElement | null>,
  name: `--${string}`,
  value: MotionValue<number>
) {
  useMotionValueEvent(value, 'change', (latest) => {
    element.current?.style.setProperty(name, latest.toFixed(4));
  });
}
