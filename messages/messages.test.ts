import { describe, expect, test } from 'vitest';
import en from './en.json';
import ru from './ru.json';
import uz from './uz.json';

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

/** Every leaf path, so a missing key or a shorter list shows up by name. */
function leafPaths(value: Json, path = ''): string[] {
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      leafPaths(child as Json, path ? `${path}.${key}` : key)
    );
  }
  return [path];
}

function emptyPaths(value: Json, path = ''): string[] {
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      emptyPaths(child as Json, path ? `${path}.${key}` : key)
    );
  }
  return typeof value === 'string' && value.trim() === '' ? [path] : [];
}

describe.each([
  ['ru', ru],
  ['uz', uz],
] as const)('%s messages', (_locale, messages) => {
  test('have exactly the same keys as English', () => {
    expect(leafPaths(messages as Json).sort()).toEqual(
      leafPaths(en as Json).sort()
    );
  });

  test('are empty only where English is empty', () => {
    expect(emptyPaths(messages as Json).sort()).toEqual(
      emptyPaths(en as Json).sort()
    );
  });
});
