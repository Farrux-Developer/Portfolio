import { cameraAt, fromBackToFront, type Camera } from './camera';
import {
  BLOCKS,
  DIMENSIONS,
  PLOT,
  POOL,
  type Block,
  type Opening,
  type Point,
  type Side,
} from './model';

export type Shape = {
  kind: 'guide' | 'line' | 'face' | 'glass' | 'light' | 'beam';
  d: string;
  opacity: number;
  /** How much light a wall catches, 0 to 1. */
  light?: number;
};

export type HouseDrawing = {
  shapes: Shape[];
  /** The figures on the dimension lines. */
  figures: { text: string; x: number; y: number; opacity: number }[];
};

/** More shapes than any view of the house needs. A test keeps it that way. */
export const MAX_SHAPES = 48;

/** Camera height and zoom: straight down on the plot, then from the street. */
const PLAN_VIEW = { height: 1.4, zoom: 0.74 };
const STREET_VIEW = { height: 0.4, zoom: 1 };
const SIDES: Side[] = ['front', 'back', 'left', 'right'];

type Segment = readonly [Point, Point];

/**
 * The house after `progress` steps of my process, turned by `turn` radians.
 * 0 to 1 measures the plot from above, 1 to 2 draws the house while the view
 * comes down, 2 to 3 builds it floor by floor and 3 to 4 turns on the lights.
 */
export function drawHouse(progress: number, turn: number): HouseDrawing {
  const during = (from: number, length: number) => ease((progress - from) / length);
  const standing = during(0.85, 1.1);
  const camera = cameraAt(
    turn,
    mix(PLAN_VIEW.height, STREET_VIEW.height, standing),
    mix(PLAN_VIEW.zoom, STREET_VIEW.zoom, standing)
  );
  const measured = during(0, 0.8);
  const shapes: Shape[] = [];
  const add = (shape: Shape) => {
    if (shape.d && shape.opacity > 0) shapes.push(shape);
  };
  const line = (segments: Segment[], drawn: number, kind: Shape['kind'] = 'line') =>
    add({ kind, d: trace(segments, drawn, camera), opacity: 1 });

  /* The plot and what stands where, measured from above. */
  line(DIMENSIONS.flatMap(dimensionLine), measured);
  line(ring(PLOT, 'max'), measured);
  add({
    kind: 'guide',
    d: BLOCKS.map((block) => trace(ring(onTheGround(block), 'min'), during(0.3, 0.6), camera)).join(''),
    opacity: 1 - during(1.6, 0.5),
  });

  /* The drawing. It stays until the finished part stands in its place. */
  const built = BLOCKS.map((_, index) => during(2 + index * 0.1, 0.5));
  BLOCKS.forEach((block, index) => {
    if (built[index] === 1) return;
    const start = 1 + index * 0.08;
    line(ring(block, 'min'), during(start, 0.3));
    line(uprights(block), during(start + 0.15, 0.3));
    line(ring(block, 'max'), during(start + 0.3, 0.3));
    line((block.openings ?? []).flatMap((opening) => openingLines(block, opening)), during(start + 0.4, 0.4));
  });

  /* The ground, then every block from back to front, each coming down from above. */
  const ground = during(1.9, 0.4);
  const evening = during(3.1, 0.6);
  addFaces(PLOT, ground);
  add({ kind: 'glass', d: polygon(poolCorners(), camera), opacity: ground });
  add({ kind: 'light', d: polygon(poolCorners(), camera), opacity: evening * 0.35 });
  for (const opening of BLOCKS[0].openings ?? []) {
    if (sees(BLOCKS[0], opening.side)) {
      add({ kind: 'beam', d: polygon(lightOnTheGround(BLOCKS[0], opening), camera), opacity: evening * 0.3 });
    }
  }

  const parts = new Map(
    BLOCKS.map((block, index) => [lifted(block, (1 - built[index]) * 5), index] as const)
  );
  for (const block of fromBackToFront([...parts.keys()], camera)) {
    const index = parts.get(block)!;
    const opacity = Math.min(1, built[index] * 2.5);
    addFaces(block, opacity);

    block.openings?.forEach((opening, position) => {
      if (!sees(block, opening.side)) return;
      const lit = during(3 + index * 0.06 + position * 0.05, 0.2);
      const pane = polygon(openingCorners(block, opening), camera);
      const bars = trace(barLines(block, opening), 1, camera);
      add({ kind: 'glass', d: pane + bars, opacity });
      add({ kind: 'light', d: pane, opacity: lit * 0.85 });
    });
  }

  return {
    shapes,
    figures: DIMENSIONS.map(({ from, to, end }) => {
      const middle = from.map((value, axis) => (value + to[axis]) / 2 + end[axis] * 3.2);
      const [x, y] = camera.project(middle as unknown as Point);
      const length = Math.hypot(...from.map((value, axis) => value - to[axis]));
      return { text: length.toFixed(1), x, y, opacity: during(0.4, 0.4) };
    }),
  };

  function sees({ min, max }: Block, side: Side): boolean {
    const [x, , z] = camera.position;
    return { front: z > max[2], back: z < min[2], left: x < min[0], right: x > max[0] }[side];
  }

  function addFaces(block: Block, opacity: number) {
    for (const side of SIDES) {
      if (!sees(block, side)) continue;
      add({ kind: 'face', d: polygon(wall(block, side), camera), opacity, light: lightOn(side, turn) });
    }
    add({ kind: 'face', d: polygon(top(block), camera), opacity, light: 1 });
  }
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const mix = (from: number, to: number, share: number) => from + (to - from) * share;

function ease(share: number) {
  const x = clamp(share);
  return x * x * (3 - 2 * x);
}

/** The sun stands to the left behind the visitor, so walls change while the house turns. */
function lightOn(side: Side, turn: number): number {
  const facing = { front: 0, right: Math.PI / 2, back: Math.PI, left: -Math.PI / 2 }[side];
  return 0.12 + 0.6 * clamp(Math.cos(facing + turn + 0.7));
}

/* Points on a block. */

const lifted = (block: Block, by: number): Block => ({
  ...block,
  min: [block.min[0], block.min[1] + by, block.min[2]],
  max: [block.max[0], block.max[1] + by, block.max[2]],
});

const onTheGround = ({ min, max }: Block): Block => ({
  min: [min[0], 0, min[2]],
  max: [max[0], 0, max[2]],
});

const corners = ({ min, max }: Block, y: number): Point[] => [
  [min[0], y, max[2]],
  [max[0], y, max[2]],
  [max[0], y, min[2]],
  [min[0], y, min[2]],
];

const top = (block: Block) => corners(block, block.max[1]);

function onWall({ min, max }: Block, side: Side, along: number, y: number): Point {
  if (side === 'front') return [along, y, max[2]];
  if (side === 'back') return [along, y, min[2]];
  return [side === 'left' ? min[0] : max[0], y, along];
}

function wall(block: Block, side: Side): Point[] {
  const axis = side === 'front' || side === 'back' ? 0 : 2;
  const [from, to] = [block.min[axis], block.max[axis]];
  return rectangle(block, side, from, to, block.min[1], block.max[1]);
}

const rectangle = (block: Block, side: Side, from: number, to: number, low: number, high: number) => [
  onWall(block, side, from, low),
  onWall(block, side, to, low),
  onWall(block, side, to, high),
  onWall(block, side, from, high),
];

function openingCorners(block: Block, { side, from, to, bottom, top }: Opening): Point[] {
  const floor = block.min[1];
  return rectangle(block, side, from, to, floor + bottom, floor + top);
}

function poolCorners(): Point[] {
  return corners({ min: POOL.min, max: POOL.max }, 0);
}

/** Light from a window falls outwards and spreads a little. */
function lightOnTheGround(block: Block, { side, from, to }: Opening): Point[] {
  const outwards = side === 'front' || side === 'right' ? 1.7 : -1.7;
  const axis = side === 'front' || side === 'back' ? 2 : 0;
  const away = (point: Point) =>
    point.map((value, index) => (index === axis ? value + outwards : value)) as unknown as Point;
  return [
    onWall(block, side, from, 0),
    onWall(block, side, to, 0),
    away(onWall(block, side, to + 0.5, 0)),
    away(onWall(block, side, from - 0.5, 0)),
  ];
}

/* Lines between them. */

const closed = (points: Point[]): Segment[] =>
  points.map((point, index) => [point, points[(index + 1) % points.length]]);

const ring = (block: Block, height: 'min' | 'max') => closed(corners(block, block[height][1]));

const uprights = (block: Block): Segment[] =>
  corners(block, block.min[1]).map((foot) => [foot, [foot[0], block.max[1], foot[2]]]);

function barLines(block: Block, { side, from, to, bottom, top, bars }: Opening): Segment[] {
  const floor = block.min[1];
  return Array.from({ length: bars }, (_, index) => {
    const along = mix(from, to, (index + 1) / (bars + 1));
    return [onWall(block, side, along, floor + bottom), onWall(block, side, along, floor + top)];
  });
}

const openingLines = (block: Block, opening: Opening): Segment[] => [
  ...closed(openingCorners(block, opening)),
  ...barLines(block, opening),
];

function dimensionLine({ from, to, end }: (typeof DIMENSIONS)[number]): Segment[] {
  const tick = (point: Point): Segment => [
    point.map((value, axis) => value - end[axis]) as unknown as Point,
    point.map((value, axis) => value + end[axis]) as unknown as Point,
  ];
  return [[from, to], tick(from), tick(to)];
}

/* And onto the screen. */

const at = (point: Point, { project }: Camera) =>
  project(point)
    .map((value) => value.toFixed(1))
    .join(' ');

const polygon = (points: Point[], camera: Camera) =>
  `M${points.map((point) => at(point, camera)).join('L')}Z`;

/** Draws every segment up to the given share of its length. */
function trace(segments: Segment[], share: number, camera: Camera): string {
  if (share <= 0) return '';
  return segments
    .map(([from, to]) => {
      const end = from.map((value, axis) => mix(value, to[axis], share)) as unknown as Point;
      return `M${at(from, camera)}L${at(end, camera)}`;
    })
    .join('');
}
