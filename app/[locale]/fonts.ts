import {
  JetBrains_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google';

/*
 * `subsets` only decides what gets preloaded. Every other subset stays in the
 * CSS behind its unicode-range and is fetched when a page needs those glyphs.
 */
const body = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const editorial = Playfair_Display({
  subsets: ['latin'],
  style: ['italic'],
  variable: '--font-editorial',
  display: 'swap',
});

const code = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-code',
  display: 'swap',
});

export const fontVariables = [body, editorial, code]
  .map((font) => font.variable)
  .join(' ');

/**
 * Plus Jakarta Sans has no basic Cyrillic, so Russian text uses Manrope, which
 * has the same proportions. Declared in globals.css and preloaded for /ru only.
 */
export const CYRILLIC_FONT_URL = '/fonts/manrope-cyrillic.woff2';
