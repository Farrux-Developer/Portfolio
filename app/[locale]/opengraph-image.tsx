import { ImageResponse } from 'next/og';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import { siteConfig, type LocaleCode } from '@/config';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

const TAGLINES: Record<LocaleCode, { role: string; headline: string }> = {
  en: {
    role: 'FULL-STACK WEB ARCHITECT · TASHKENT',
    headline: 'Websites & web apps engineered for speed, search & conversion.',
  },
  ru: {
    role: 'FULL-STACK ВЕБ-АРХИТЕКТОР · ТАШКЕНТ',
    headline: 'Сайты и веб-сервисы для скорости, SEO и заявок.',
  },
  uz: {
    role: 'FULL-STACK VEB-ARXITEKTOR · TOSHKENT',
    headline: 'Tezlik, SEO va mijozlar uchun yaratilgan veb-tizimlar.',
  },
};

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';
  const copy = TAGLINES[loc];

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#09090B',
          color: '#FAFAFA',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #27272A',
            paddingBottom: '24px',
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '0.2em',
            }}
          >
            {siteConfig.owner.shortBrand}
          </span>
          <span style={{ fontSize: 18, color: '#A1A1AA' }}>{copy.role}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: 58, fontWeight: 700, lineHeight: 1.1 }}>
            {copy.headline}
          </div>
          <div style={{ fontSize: 24, color: '#A1A1AA' }}>
            Next.js · TypeScript · PostgreSQL · Payme / Click · EN / RU / UZ
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 20,
            color: '#D4D4D8',
          }}
        >
          <span>{siteConfig.owner.name.en}</span>
          <span>github.com/{siteConfig.owner.githubUsername}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
