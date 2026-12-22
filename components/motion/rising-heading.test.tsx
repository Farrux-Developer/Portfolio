import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { RisingHeading } from './rising-heading';

const html = renderToStaticMarkup(
  <RisingHeading as="h1">
    I draft it, <em>then I build it.</em>
  </RisingHeading>
);

test('gives screen readers the sentence in one piece', () => {
  expect(html).toContain('<h1 data-reveal="lines" aria-label="I draft it, then I build it."');
  expect(html).toContain('<span aria-hidden="true">');
});

test('keeps every word and space, and the italics', () => {
  expect(html.replace(/<[^>]+>/g, '')).toBe('I draft it, then I build it.');
  expect(html).toMatch(/<em>.*then.*<\/em>/);
});

test('expects a new line where the italics start', () => {
  expect(html).toMatch(/--line:0"><span>draft/);
  expect(html).toMatch(/--line:1"><span>then/);
});
