import { describe, expect, test } from 'vitest';
import { hoursAhead } from './time-difference';

const winter = new Date('2026-01-15T09:30:20Z');
const summer = new Date('2026-07-15T21:59:59Z');

describe('hours between Tashkent and the visitor', () => {
  test.each([
    ['UTC', winter, 0, 5],
    ['Berlin in winter', winter, 60, 4],
    ['Berlin in summer', summer, 120, 3],
    ['Tashkent', winter, 300, 0],
    ['Tokyo', summer, 540, -4],
    ['Delhi, half an hour off', winter, 330, -0.5],
    ['Los Angeles, a day behind', summer, -420, 12],
  ])('%s', (_place, at, visitorOffset, expected) => {
    expect(hoursAhead('Asia/Tashkent', at, visitorOffset)).toBe(expected);
  });

  test('follows summer time in the other zone', () => {
    expect(hoursAhead('Europe/Berlin', winter, 0)).toBe(1);
    expect(hoursAhead('Europe/Berlin', summer, 0)).toBe(2);
  });
});
