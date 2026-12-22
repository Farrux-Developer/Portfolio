/** What a designer would note next to an element: "h1  612 × 166  84px Plus Jakarta Sans". */
export function describeElement(element: Element): string {
  const { width, height } = element.getBoundingClientRect();
  const { display, fontSize, fontFamily } = getComputedStyle(element);
  const parts = [
    element.tagName.toLowerCase(),
    `${Math.round(width)} × ${Math.round(height)}`,
  ];

  if (holdsText(element)) {
    parts.push(`${Math.round(parseFloat(fontSize))}px ${firstFont(fontFamily)}`);
  } else if (/grid|flex/.test(display)) {
    parts.push(display);
  }
  return parts.join('   ');
}

function holdsText(element: Element): boolean {
  return [...element.childNodes].some(
    (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim()
  ) || element.matches('h1, h2, h3');
}

/** Manrope is only there for Cyrillic letters, so it comes first but counts on Russian pages alone. */
function firstFont(fontFamily: string): string {
  const names = fontFamily.split(',').map((name) => name.trim().replace(/["']/g, ''));
  const russian = document.documentElement.lang === 'ru';
  const name = names.find((name) => russian || !name.endsWith('Cyrillic')) ?? '';
  return name.replace(' Cyrillic', '');
}
