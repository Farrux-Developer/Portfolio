import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';
import { HOUSE } from '@/components/draft/house';
import { siteConfig } from '@/config';
import { routing } from '@/i18n/routing';
import { toLocale, type LocalePageProps } from '@/lib/locale';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/* Drawn once per language, at build time. */
export const dynamic = 'force-static';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/* The ink tone from globals.css, which an image cannot read. */
const INK = {
  paper: '#111111',
  text: '#fafafa',
  strong: '#d4d4d8',
  soft: '#a1a1aa',
  grid: '#1c1c1e',
  accent: '#60a5fa',
  walls: { 1: '#242424', 2: '#343434', 3: '#494949' },
};

const HOUSE_POSITION = 'translate(540 190) scale(0.62) translate(-420 -20)';

/** Everything left of this line is built, the rest is still a drawing. */
const EDGE = 905;

const GRID = [
  ...Array.from({ length: 20 }, (_, column) => `M${column * 60 + 30} 0V630`),
  ...Array.from({ length: 10 }, (_, row) => `M0 ${row * 60 + 45}H1200`),
].join('');

/** The card that messengers and social networks show for a link to the site. */
export default async function OpenGraphImage({ params }: LocalePageProps) {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'hero' });

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: '60px 72px',
          background: INK.paper,
          color: INK.text,
          fontFamily: 'Sans, Sans Cyrillic',
        }}
      >
        <svg
          width={size.width}
          height={size.height}
          fill="none"
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          <defs>
            <clipPath id="built">
              <rect width={EDGE} height={size.height} />
            </clipPath>
            <clipPath id="drawn">
              <rect x={EDGE} width={size.width - EDGE} height={size.height} />
            </clipPath>
          </defs>
          <path d={GRID} stroke={INK.grid} strokeWidth={1.5} />
          <g clipPath="url(#built)">
            <g transform={HOUSE_POSITION}>
              {HOUSE.faces.map(({ tone, path }) => (
                <path key={path} d={path} fill={INK.walls[tone]} />
              ))}
              {HOUSE.windows.map((path) => (
                <path
                  key={path}
                  d={path}
                  fill={INK.accent}
                  stroke={INK.paper}
                  strokeWidth={5}
                />
              ))}
            </g>
          </g>
          <g clipPath="url(#drawn)">
            <g transform={HOUSE_POSITION} stroke={INK.accent} strokeWidth={3}>
              <path d={HOUSE.windows.join('')} />
            </g>
          </g>
          <g transform={HOUSE_POSITION} stroke={INK.accent} strokeWidth={3}>
            <path d={HOUSE.edges.join('')} />
          </g>
          <path d={`M${EDGE} 0V630`} stroke={INK.accent} strokeWidth={3} />
        </svg>

        <div style={{ display: 'flex', fontSize: 30, fontWeight: 700 }}>
          {siteConfig.owner.name[locale]}
        </div>
        <div style={{ display: 'flex', marginTop: 4, fontSize: 26, color: INK.soft }}>
          {t('role')}
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginTop: 44,
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: '-0.04em',
          }}
        >
          {t.rich('headline', {
            em: (chunks) => (
              <span
                style={{
                  fontFamily: 'Serif, Serif Cyrillic',
                  fontStyle: 'italic',
                  fontWeight: 500,
                  letterSpacing: '-0.02em',
                  color: INK.strong,
                }}
              >
                {chunks}
              </span>
            ),
          })}
        </div>
      </div>
    ),
    { ...size, fonts: await loadFonts() }
  );
}

/** The site's fonts in a format this renderer reads. It cannot use the ones from next/font. */
function loadFonts() {
  return Promise.all(
    (
      [
        ['Sans', 'plus-jakarta-sans', 'latin', 500, 'normal'],
        ['Sans', 'plus-jakarta-sans', 'latin', 700, 'normal'],
        ['Sans Cyrillic', 'manrope', 'cyrillic', 500, 'normal'],
        ['Sans Cyrillic', 'manrope', 'cyrillic', 700, 'normal'],
        ['Serif', 'playfair-display', 'latin', 500, 'italic'],
        ['Serif Cyrillic', 'playfair-display', 'cyrillic', 500, 'italic'],
      ] as const
    ).map(async ([name, family, subset, weight, style]) => ({
      name,
      weight,
      style,
      data: await readFile(
        join(
          process.cwd(),
          `node_modules/@fontsource/${family}/files/${family}-${subset}-${weight}-${style}.woff`
        )
      ),
    }))
  );
}
