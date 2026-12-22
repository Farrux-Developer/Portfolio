import { describe, expect, test } from 'vitest';
import en from './en.json';
import ru from './ru.json';
import uz from './uz.json';

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

/** Every text with its path, so a missing key or a shorter list shows up by name. */
function textsByPath(messages: Json, path = ''): Record<string, string> {
  if (messages === null || typeof messages !== 'object') {
    return { [path]: String(messages) };
  }
  return Object.assign(
    {},
    ...Object.entries(messages).map(([key, child]) =>
      textsByPath(child as Json, path ? `${path}.${key}` : key)
    )
  );
}

function mapTexts<T>(texts: Record<string, string>, map: (text: string) => T) {
  return Object.fromEntries(
    Object.entries(texts).map(([path, text]) => [path, map(text)])
  );
}

const isEmpty = (text: string) => text.trim() === '';

/** The tags and {placeholders} a component fills in, in any order. */
const markup = (text: string) => (text.match(/<\/?\w+>|\{\w+/g) ?? []).sort();

const english = textsByPath(en);

describe.each([
  ['ru', textsByPath(ru)],
  ['uz', textsByPath(uz)],
])('%s messages', (_locale, texts) => {
  test('have exactly the same keys as English', () => {
    expect(Object.keys(texts).sort()).toEqual(Object.keys(english).sort());
  });

  test('are empty only where English is empty', () => {
    expect(mapTexts(texts, isEmpty)).toEqual(mapTexts(english, isEmpty));
  });

  test('use the same tags and placeholders as English', () => {
    expect(mapTexts(texts, markup)).toEqual(mapTexts(english, markup));
  });
});
