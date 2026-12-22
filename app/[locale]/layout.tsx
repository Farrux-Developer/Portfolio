import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { preload } from 'react-dom';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '../globals.css';
import { routing } from '@/i18n/routing';
import { siteConfig } from '@/config';
import { getCanonicalSiteUrl } from '@/lib/env';
import { toLocale, type LocalePageProps } from '@/lib/locale';
import { buildCanonicalAlternates } from '@/lib/seo';
import { MotionRoot, MotionScript } from '@/components/motion/motion-root';
import { ThemeProvider } from '@/components/theme-provider';
import { XrayMode } from '@/components/xray/xray-mode';
import { Navbar } from '@/components/navbar';
import { CommandPaletteLauncher } from '@/components/command-palette-launcher';
import { Footer } from '@/components/footer';
import { CYRILLIC_FONT_URL, fontVariables } from './fonts';

const OPEN_GRAPH_LOCALES = { en: 'en_US', ru: 'ru_RU', uz: 'uz_UZ' };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'meta' });
  const name = siteConfig.owner.name[locale];

  return {
    metadataBase: new URL(getCanonicalSiteUrl()),
    title: { default: t('siteTitle'), template: `%s · ${name}` },
    description: t('siteDescription'),
    alternates: buildCanonicalAlternates(locale, '/'),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
    openGraph: {
      siteName: name,
      type: 'website',
      locale: OPEN_GRAPH_LOCALES[locale],
      alternateLocale: routing.locales
        .filter((other) => other !== locale)
        .map((other) => OPEN_GRAPH_LOCALES[other]),
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  if (locale === 'ru') {
    preload(CYRILLIC_FONT_URL, {
      as: 'font',
      type: 'font/woff2',
      crossOrigin: 'anonymous',
    });
  }

  const tNav = await getTranslations('nav');
  /* Only what client components on every page need. /order and /services add their own. */
  const { nav, command, clock, xray } = await getMessages();
  const isVercelDeployment = process.env.VERCEL === '1';

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={fontVariables}
    >
      <head>
        <MotionScript />
      </head>
      <body className="min-h-screen bg-paper text-ink selection:bg-ink selection:text-paper">
        <NextIntlClientProvider locale={locale} messages={{ nav, command, clock, xray }}>
          <ThemeProvider>
            <MotionRoot />
            <XrayMode />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
            >
              {tNav('skipToContent')}
            </a>
            <div className="relative flex min-h-screen flex-col">
              <Navbar />
              <CommandPaletteLauncher />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
        {isVercelDeployment && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
