import type { Block, Point } from './model';

/** What the drawing fits in, for the viewBox. */
export const VIEW = { width: 720, height: 490 } as const;

const CENTRE: Point = [0, 2, 0.8];
const DISTANCE = 46;
const PIXELS_PER_METRE = 31;

/** Slightly above the middle, because what is closer to the camera looks bigger. */
const HORIZON = VIEW.height * 0.45;

export type Camera = {
  position: Point;
  project: (point: Point) => readonly [x: number, y: number];
};

/** Looks at the middle of the house from any side. Angles are in radians. */
export function cameraAt(turn: number, height: number, zoom = 1): Camera {
  const [sinTurn, cosTurn] = [Math.sin(turn), Math.cos(turn)];
  const [sinHeight, cosHeight] = [Math.sin(height), Math.cos(height)];

  return {
    position: [
      CENTRE[0] - DISTANCE * cosHeight * sinTurn,
      CENTRE[1] + DISTANCE * sinHeight,
      CENTRE[2] + DISTANCE * cosHeight * cosTurn,
    ],
    project([px, py, pz]) {
      const [x, y, z] = [px - CENTRE[0], py - CENTRE[1], pz - CENTRE[2]];
      const across = x * cosTurn + z * sinTurn;
      const towards = z * cosTurn - x * sinTurn;
      const up = y * cosHeight - towards * sinHeight;
      const closeness = y * sinHeight + towards * cosHeight;
      const scale = (zoom * PIXELS_PER_METRE * DISTANCE) / (DISTANCE - closeness);
      return [VIEW.width / 2 + across * scale, HORIZON - up * scale];
    },
  };
}

/** Whether `a` can hide a part of `b`: there is a gap between them, and the camera is on the side of `a`. */
export function isInFrontOf(a: Block, b: Block, { position }: Camera): boolean {
  for (const axis of [0, 1, 2] as const) {
    if (a.min[axis] >= b.max[axis]) return position[axis] > a.min[axis];
    if (b.min[axis] >= a.max[axis]) return position[axis] < a.max[axis];
  }
  return false;
}

/** Furthest away first, so whatever is closer gets painted over it. */
export function fromBackToFront(blocks: Block[], camera: Camera): Block[] {
  const waiting = [...blocks];
  const sorted: Block[] = [];
  while (waiting.length) {
    const next = waiting.findIndex((block) =>
      waiting.every((other) => other === block || !isInFrontOf(block, other, camera))
    );
    sorted.push(...waiting.splice(Math.max(next, 0), 1));
  }
  return sorted;
}
