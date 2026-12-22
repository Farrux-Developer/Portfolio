/** Metres. x runs to the right, y up and z towards the garden in front. */
export type Point = readonly [x: number, y: number, z: number];

export type Side = 'front' | 'back' | 'left' | 'right';

export type Opening = {
  side: Side;
  /** Start and end along the wall. */
  from: number;
  to: number;
  /** Height above the floor of its block. */
  bottom: number;
  top: number;
  /** Bars between the panes. */
  bars: number;
};

export type Block = { min: Point; max: Point; openings?: Opening[] };

/** The plot of land, with a pool in front of the house. */
export const PLOT: Block = { min: [-7.5, -0.3, -5], max: [7.5, 0, 6.6] };

export const POOL = { min: [-5.2, 0, 4.4], max: [1.2, 0, 5.9] } as const;

/** Everything that stands on the plot, from the ground up. No two blocks overlap. */
export const BLOCKS: Block[] = [
  {
    min: [-5, 0, -3.2],
    max: [3.4, 2.8, 3],
    openings: [
      { side: 'front', from: -4.5, to: -1.3, bottom: 0.15, top: 2.4, bars: 3 },
      { side: 'front', from: -0.6, to: 0.5, bottom: 0, top: 2.4, bars: 0 },
      { side: 'front', from: 1.1, to: 3, bottom: 0.9, top: 2.4, bars: 1 },
      { side: 'right', from: -2.4, to: 2.2, bottom: 0.15, top: 2.4, bars: 3 },
      { side: 'back', from: -4, to: -1.6, bottom: 0.9, top: 2.4, bars: 1 },
      { side: 'back', from: 0, to: 2.6, bottom: 0.15, top: 2.4, bars: 2 },
      { side: 'left', from: -2.2, to: 0.4, bottom: 0.9, top: 2.4, bars: 1 },
    ],
  },
  /* Two columns carry the upper floor over the car port. */
  { min: [5.2, 0, 2.7], max: [5.5, 2.8, 3] },
  { min: [5.2, 0, -3.2], max: [5.5, 2.8, -2.9] },
  { min: [-5.4, 2.8, -3.6], max: [6, 3.1, 3.9] },
  {
    min: [-2.4, 3.1, -3.2],
    max: [5.6, 5.8, 3.4],
    openings: [
      { side: 'front', from: -1.9, to: 1.7, bottom: 0.3, top: 2.4, bars: 3 },
      { side: 'front', from: 2.4, to: 5.1, bottom: 0.3, top: 2.4, bars: 2 },
      { side: 'right', from: -2.6, to: -0.6, bottom: 0.9, top: 2.4, bars: 1 },
      { side: 'right', from: 0.4, to: 2.9, bottom: 0.3, top: 2.4, bars: 1 },
      { side: 'back', from: -1.8, to: 0.8, bottom: 0.9, top: 2.4, bars: 1 },
      { side: 'back', from: 2, to: 4.8, bottom: 0.9, top: 2.4, bars: 2 },
      { side: 'left', from: -2.4, to: 2.6, bottom: 0, top: 2.4, bars: 3 },
    ],
  },
  { min: [-2.9, 5.8, -3.6], max: [6, 6.1, 3.9] },
];

/** The dimension lines beside the plot. */
export const DIMENSIONS: { from: Point; to: Point; end: Point }[] = [
  { from: [-7.5, 0, 7.6], to: [7.5, 0, 7.6], end: [0, 0, 0.3] },
  { from: [8.5, 0, -5], to: [8.5, 0, 6.6], end: [0.3, 0, 0] },
];
