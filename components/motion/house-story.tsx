'use client';

import { useCallback, useLayoutEffect, useRef, type PointerEvent, type ReactNode } from 'react';
import { frame, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { Rotate3d } from 'lucide-react';
import { VIEW } from '@/lib/house/camera';
import { drawHouse, MAX_SHAPES } from '@/lib/house/draw';

const STEPS = 4;

/** Scrolling turns the house a little by itself, from the first angle to the second. */
const FROM = -0.35;
const TO = 0.62;

const RADIANS_PER_PIXEL = 0.009;

const finished = drawHouse(STEPS, TO);

const wantsStillness = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

type HouseStoryProps = {
  hint: string;
  /** One list item for each step. */
  children: ReactNode;
};

/**
 * A house that is measured, drawn, built and lit while the steps scroll past. It
 * is a real 3D model (lib/house), drawn as plain SVG, so it needs no 3D library,
 * works in both themes and is there without JavaScript. Drag it to look around.
 */
export function HouseStory({ hint, children }: HouseStoryProps) {
  const picture = useRef<SVGSVGElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  const grip = useRef<{ x: number; turn: number; speed: number } | null>(null);

  const { scrollYProgress } = useScroll({
    target: steps,
    offset: ['start 0.8', 'end 0.75'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.5 });
  const turned = useSpring(0, { stiffness: 110, damping: 22 });

  const draw = useCallback(() => {
    const still = wantsStillness();
    const share = still ? 1 : progress.get();
    if (picture.current) {
      paint(picture.current, share * STEPS, FROM + (TO - FROM) * share + turned.get());
    }
    steps.current?.style.setProperty('--progress', share.toFixed(4));
    [...(steps.current?.children ?? [])].forEach((step, index) =>
      step.toggleAttribute(
        'data-current',
        !still && index === Math.min(STEPS - 1, Math.floor(share * STEPS))
      )
    );
  }, [progress, turned]);

  /* Both can change in the same frame, and one drawing is enough for that. */
  const redraw = () => frame.render(draw);
  useMotionValueEvent(progress, 'change', redraw);
  useMotionValueEvent(turned, 'change', redraw);
  useLayoutEffect(draw, [draw]);

  const onPointerDown = (event: PointerEvent<SVGSVGElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    grip.current = { x: event.clientX, turn: turned.get(), speed: 0 };
  };

  const onPointerMove = ({ clientX }: PointerEvent) => {
    if (!grip.current) return;
    const { x, turn, speed } = grip.current;
    const step = (clientX - x) * RADIANS_PER_PIXEL;
    grip.current = { x: clientX, turn: turn + step, speed: speed * 0.6 + step * 0.4 };
    turned.set(grip.current.turn);
  };

  /* Let go in the middle of a movement and the house turns on for a moment. */
  const release = () => {
    if (grip.current && !wantsStillness()) {
      turned.set(grip.current.turn + grip.current.speed * 9);
    }
    grip.current = null;
  };

  return (
    <div className="house-story mt-10 sm:mt-14 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-16">
      <div className="house-stage">
        <svg
          ref={picture}
          aria-hidden="true"
          viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
          className="house"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={release}
          onPointerCancel={release}
        >
          {finished.figures.map(({ text, x, y }) => (
            <text key={text} x={x.toFixed(1)} y={y.toFixed(1)}>
              {text}
            </text>
          ))}
          {Array.from({ length: MAX_SHAPES }, (_, index) => {
            const shape = finished.shapes[index];
            return (
              <path
                key={index}
                data-kind={shape?.kind}
                d={shape?.d}
                opacity={shape?.opacity}
                style={{ '--light': shape?.light }}
              />
            );
          })}
        </svg>
        <p aria-hidden="true" className="house-hint">
          <Rotate3d className="size-4" strokeWidth={1.75} />
          {hint}
        </p>
      </div>

      <ol ref={steps} className="house-steps">
        {children}
      </ol>
    </div>
  );
}

/** Writes a view of the house straight into the existing elements, without React. */
function paint(picture: SVGSVGElement, progress: number, turn: number) {
  const { shapes, figures } = drawHouse(progress, turn);

  picture.querySelectorAll('text').forEach((text, index) => {
    const { x, y, opacity } = figures[index];
    text.setAttribute('x', x.toFixed(1));
    text.setAttribute('y', y.toFixed(1));
    text.setAttribute('opacity', opacity.toFixed(2));
  });

  picture.querySelectorAll('path').forEach((path, index) => {
    const shape = shapes[index];
    if (!shape) {
      if (path.hasAttribute('d')) path.removeAttribute('d');
      return;
    }
    path.dataset.kind = shape.kind;
    path.setAttribute('d', shape.d);
    path.setAttribute('opacity', shape.opacity.toFixed(2));
    path.style.setProperty('--light', shape.light?.toFixed(3) ?? '');
  });
}
