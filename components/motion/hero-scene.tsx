'use client';

import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react';
import { useMotionValueEvent, useSpring } from 'motion/react';
import { ChevronsLeftRight } from 'lucide-react';
import { DesktopFrame } from '@/components/draft/screens';
import { BuildLine } from '@/components/motion/build-line';
import { useCssVariable } from '@/components/motion/use-css-variable';

/** Where the line rests: two thirds built, one third still a drawing. */
const REST = 0.66;

/** The scene stands at a slight angle until the mouse moves it, from -1 to 1. */
const REST_TILT = { x: 0.75, y: -0.5 };

/** A finger has to move this far sideways before it takes the line, so scrolling stays scrolling. */
const TOUCH_SLOP = 8;

type HeroSceneProps = {
  /** The finished screen, and the same screen as a drawing. */
  screen: ReactNode;
  drawing: ReactNode;
  /** The dimension line above the screen, and what floats in front of it. */
  above: ReactNode;
  children: ReactNode;
  address: string;
  labels: { slider: string; built: string; draft: string };
};

/**
 * The hero draws itself on a table, stands up, and a line builds most of it.
 * After that the line belongs to the visitor: drag it, click, or use the arrow
 * keys. It stays where it is dropped. The opening animation is plain CSS, so it
 * does not wait for this component.
 */
export function HeroScene({
  screen,
  drawing,
  above,
  children,
  address,
  labels,
}: HeroSceneProps) {
  const scene = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);

  /* The line is always at `aim + gap`. The gap closes softly, so a line that is
     being dragged sticks to the pointer and one that is sent somewhere glides. */
  const aim = useRef(REST);
  const gap = useSpring(0, { stiffness: 260, damping: 30 });
  const drag = useRef<{ x: number; y: number; holds: boolean } | null>(null);

  const tiltX = useSpring(REST_TILT.x, { stiffness: 70, damping: 18 });
  const tiltY = useSpring(REST_TILT.y, { stiffness: 70, damping: 18 });
  useCssVariable(scene, '--tilt-x', tiltX);
  useCssVariable(scene, '--tilt-y', tiltY);

  const drawLine = () => {
    scene.current?.style.setProperty('--built', limit(aim.current + gap.get()).toFixed(4));
  };
  useMotionValueEvent(gap, 'change', drawLine);

  const follow = (to: number) => {
    aim.current = limit(to);
    if (slider.current) slider.current.value = String(aim.current * 100);
    drawLine();
  };

  const glideTo = (to: number) => {
    const element = scene.current;
    if (!element) return;
    /* This also takes over from the opening animation, at the point it has reached. */
    const from = Number(getComputedStyle(element).getPropertyValue('--built'));
    element.dataset.taken = '';
    aim.current = limit(to);
    gap.jump(from - aim.current);
    gap.set(0);
    follow(to);
  };

  const hold = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current!.holds = true;
    if (scene.current) scene.current.dataset.held = '';
    /* Straight on, the line is exactly under the pointer. */
    tiltX.set(0);
    tiltY.set(0);
    glideTo(across(event));
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    drag.current = { x: event.clientX, y: event.clientY, holds: false };
    if (event.pointerType !== 'touch') hold(event);
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!drag.current) return;
    if (drag.current.holds) {
      follow(across(event));
      return;
    }
    const sideways = Math.abs(event.clientX - drag.current.x);
    const upOrDown = Math.abs(event.clientY - drag.current.y);
    if (sideways > TOUCH_SLOP && sideways > upOrDown) hold(event);
  };

  const release = () => {
    drag.current = null;
    if (scene.current) delete scene.current.dataset.held;
  };

  /* The whole first screen moves the scene, not only the picture itself. */
  useEffect(() => {
    const stage = scene.current?.closest('section');
    if (!stage) return;

    const lean = ({ pointerType, clientX, clientY }: globalThis.PointerEvent) => {
      if (pointerType !== 'mouse' || drag.current) return;
      tiltX.set((clientX / window.innerWidth) * 2 - 1);
      tiltY.set((clientY / window.innerHeight) * 2 - 1);
    };
    const rest = () => {
      tiltX.set(REST_TILT.x);
      tiltY.set(REST_TILT.y);
    };

    const listeners = new AbortController();
    const { signal } = listeners;
    stage.addEventListener('pointermove', lean, { passive: true, signal });
    stage.addEventListener('pointerleave', rest, { signal });
    return () => listeners.abort();
  }, [tiltX, tiltY]);

  return (
    <div
      ref={scene}
      className="hero-scene"
      style={{ '--built': REST, '--tilt-x': REST_TILT.x, '--tilt-y': REST_TILT.y }}
    >
      <div className="hero-model">
        {above}
        <div className="hero-layers relative">
          <div aria-hidden="true" className="hero-paper" />
          <DesktopFrame
            address={address}
            className="has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent"
          >
            <div
              className="build-stage aspect-[16/9] cursor-ew-resize touch-pan-y select-none"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={release}
              onPointerCancel={release}
              onClick={(event) => glideTo(across(event))}
            >
              <input
                ref={slider}
                type="range"
                min={0}
                max={100}
                step={5}
                defaultValue={REST * 100}
                aria-label={labels.slider}
                onChange={(event) => glideTo(event.target.valueAsNumber / 100)}
                className="sr-only"
              />
              {screen}
              <BuildLine drawing={drawing}>
                <span className="build-handle">
                  <ChevronsLeftRight className="size-5" />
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
      </div>
    </div>
  );
}

const limit = (value: number) => Math.min(1, Math.max(0, value));

/** How far across an element the pointer is, from 0 to 1. */
function across({ clientX, currentTarget }: { clientX: number; currentTarget: Element }) {
  const { left, width } = currentTarget.getBoundingClientRect();
  return (clientX - left) / width;
}
