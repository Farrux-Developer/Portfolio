import { describe, expect, test } from 'vitest';
import { WIREFRAMES } from './wireframes';

describe.each(Object.entries(WIREFRAMES))('the drawing of %s', (_, { boxes, bars }) => {
  test('stays inside its 1440×900 screen', () => {
    for (const [left, top, right, bottom] of [...boxes, ...bars]) {
      expect(left).toBeGreaterThanOrEqual(0);
      expect(top).toBeGreaterThanOrEqual(0);
      expect(right).toBeGreaterThan(left);
      expect(bottom).toBeGreaterThan(top);
      expect(right).toBeLessThanOrEqual(1440);
      expect(bottom).toBeLessThanOrEqual(900);
    }
  });
});
