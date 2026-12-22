import { describe, expect, test } from 'vitest';
import { cameraAt, fromBackToFront, VIEW } from './camera';
import { drawHouse, MAX_SHAPES } from './draw';
import { BLOCKS } from './model';

const TURNS = Array.from({ length: 48 }, (_, index) => (index / 48) * 2 * Math.PI);
const MOMENTS = Array.from({ length: 21 }, (_, index) => index / 5);

const kinds = (progress: number, turn = 0.6) =>
  new Set(drawHouse(progress, turn).shapes.map(({ kind }) => kind));

describe('the house', () => {
  test('is measured, drawn, built and lit, in this order', () => {
    expect(drawHouse(0, 0.6).shapes).toEqual([]);
    expect([...kinds(1)].sort()).toEqual(['guide', 'line']);
    expect(kinds(2.9)).toContain('face');
    expect(kinds(2.9)).not.toContain('light');
    expect(kinds(4)).toContain('light');
    expect(kinds(4)).not.toContain('guide');
  });

  test('never needs more shapes than there are elements for', () => {
    const counts = MOMENTS.flatMap((moment) =>
      TURNS.map((turn) => drawHouse(moment, turn).shapes.length)
    );
    expect(Math.max(...counts)).toBeLessThanOrEqual(MAX_SHAPES);
  });

  test('stays inside the picture from every side', () => {
    for (const moment of [1, 2, 4]) {
      for (const turn of TURNS) {
        const { shapes, figures } = drawHouse(moment, turn);
        const points = shapes.flatMap(({ d }) =>
          d.split(/[MLZ]/).filter(Boolean).map((pair) => pair.split(' ').map(Number))
        );
        for (const [x, y] of [...points, ...figures.map((figure) => [figure.x, figure.y])]) {
          expect(x).toBeGreaterThan(0);
          expect(x).toBeLessThan(VIEW.width);
          expect(y).toBeGreaterThan(0);
          expect(y).toBeLessThan(VIEW.height);
        }
      }
    }
  });

  test('paints the columns behind the house when seen from the left', () => {
    const [house, column] = BLOCKS;
    const order = (turn: number) => {
      const sorted = fromBackToFront(BLOCKS, cameraAt(turn, 0.4));
      return Math.sign(sorted.indexOf(column) - sorted.indexOf(house));
    };
    expect(order(-Math.PI / 2)).toBe(1);
    expect(order(Math.PI / 2)).toBe(-1);
  });
});
