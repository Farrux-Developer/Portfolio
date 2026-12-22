'use client';

import { useRef, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { useMotionValue, useSpring } from 'motion/react';
import { ChevronsLeftRight } from 'lucide-react';
import { DesktopFrame } from '@/components/draft/screens';
import { BuildLine } from '@/components/motion/build-line';
import { useCssVariable } from '@/components/motion/use-css-variable';

/** Where the line rests: two thirds built, one third still a drawing. */
const REST = 0.66;

type HeroSceneProps = {
  /** The finished screen, and the same screen as a drawing. */
  screen: ReactNode;
  drawing: ReactNode;
  /** What stands in front of the screen. */
  children: ReactNode;
  address: string;
  labels: { slider: string; built: string; draft: string };
};

/**
 * The hero draws itself, then a line builds most of it. After that the line
 * belongs to the visitor: mouse, finger or arrow keys. The opening animation is
 * plain CSS, so it does not wait for this component.
 */
export function HeroScene({ screen, drawing, children, address, labels }: HeroSceneProps) {
  const scene = useRef<HTMLDivElement>(null);

  const target = useMotionValue(REST);
  const built = useSpring(target, { stiffness: 260, damping: 32 });
  const tiltX = useSpring(0, { stiffness: 90, damping: 20 });
  const tiltY = useSpring(0, { stiffness: 90, damping: 20 });
  useCssVariable(scene, '--built', built);
  useCssVariable(scene, '--tilt-x', tiltX);
  useCssVariable(scene, '--tilt-y', tiltY);

  const moveLine = (to: number) => {
    const element = scene.current;
    if (element && !('taken' in element.dataset)) {
      /* Take the line from the opening animation at the point it has reached. */
      built.jump(Number(getComputedStyle(element).getPropertyValue('--built')));
      element.dataset.taken = '';
    }
    target.set(Math.min(1, Math.max(0, to)));
  };

  const followPointer = (event: PointerEvent<HTMLElement>) => {
    const { x, y } = positionWithin(event);
    moveLine(x);
    if (event.pointerType !== 'mouse') return;
    tiltX.set(x * 2 - 1);
    tiltY.set(y * 2 - 1);
  };

  const release = (event: PointerEvent<HTMLElement>) => {
    /* A finger leaves the line where it dropped it. */
    if (event.pointerType !== 'mouse') return;
    target.set(REST);
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div ref={scene} className="hero-scene relative" style={{ '--built': REST }}>
      <DesktopFrame
        address={address}
        className="has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent"
      >
        <div
          className="build-stage aspect-[16/9] cursor-ew-resize touch-pan-y select-none"
          onPointerMove={followPointer}
          onPointerLeave={release}
          onClick={(event) => moveLine(positionWithin(event).x)}
        >
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            defaultValue={REST * 100}
            aria-label={labels.slider}
            onChange={(event) => moveLine(event.target.valueAsNumber / 100)}
            className="sr-only"
          />
          {screen}
          <BuildLine drawing={drawing}>
            <span className="build-handle">
              <ChevronsLeftRight className="size-4" />
            </span>
            <span className="build-labels">
              <span>{labels.built}</span>
              <span>{labels.draft}</span>
            </span>
          </BuildLine>
        </div>
      </DesktopFrame>
      {children}
    </div>
  );
}

/** The pointer inside an element, from 0 to 1 on both axes. */
function positionWithin({ clientX, clientY, currentTarget }: MouseEvent<HTMLElement>) {
  const { left, top, width, height } = currentTarget.getBoundingClientRect();
  return { x: (clientX - left) / width, y: (clientY - top) / height };
}
