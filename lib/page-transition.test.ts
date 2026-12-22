import { expect, test } from 'vitest';
import { projectIn } from './page-transition';

test('finds the project in an address, in every language', () => {
  expect(projectIn('/work/kinora')).toBe('kinora');
  expect(projectIn('/ru/work/core-code?from=home#code')).toBe('core-code');
});

test('finds none on other pages', () => {
  expect(projectIn('/work')).toBeUndefined();
  expect(projectIn('/uz/work/')).toBeUndefined();
  expect(projectIn('/order?type=web-app-dashboard&from=kinora')).toBeUndefined();
});
