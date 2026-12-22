import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { preload } from 'react-dom';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import '../globals.css';
import { routing } from '@/i18n/routing';
import { siteConfig, type LocaleCode } from '@/config';
import { getCanonicalSiteUrl } from '@/lib/env';
import { buildCanonicalAlternates } from '@/lib/seo';
import { ThemeProvider } from '@/components/theme-provider';
import { ScrollProgress } from '@/components/scroll-progress';
import { Navbar } from '@/components/navbar';
import { CommandPaletteLauncher } from '@/components/command-palette-launcher';
import { Footer } from '@/components/footer';
import { CYRILLIC_FONT_URL, fontVariables } from './fonts';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';
  const tMeta = await getTranslations({
    locale: resolvedLocale,
    namespace: 'meta',
  });

  const baseUrl = getCanonicalSiteUrl();
  const ogLocale =
    resolvedLocale === 'ru'
      ? 'ru_RU'
      : resolvedLocale === 'uz'
        ? 'uz_UZ'
        : 'en_US';

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: tMeta('siteTitle'),
      template: `%s · ${siteConfig.owner.shortBrand}`,
    },
    description: tMeta('siteDescription'),
    alternates: buildCanonicalAlternates(resolvedLocale, '/'),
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
      title: tMeta('siteTitle'),
      description: tMeta('siteDescription'),
      url: baseUrl,
      siteName: `${siteConfig.owner.shortBrand} — ${siteConfig.owner.name.en}`,
      type: 'website',
      locale: ogLocale,
      alternateLocale: ['en_US', 'ru_RU', 'uz_UZ'],
    },
    twitter: {
      card: 'summary_large_image',
      title: tMeta('siteTitle'),
      description: tMeta('siteDescription'),
    },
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
  /* Only what the header and Ctrl+K need. /order and /services add their own. */
  const { nav, command } = await getMessages();
  const isVercelDeployment = process.env.VERCEL === '1';

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={fontVariables}
    >
      <body className="min-h-screen bg-paper text-ink selection:bg-ink selection:text-paper">
        <NextIntlClientProvider locale={locale} messages={{ nav, command }}>
          <ThemeProvider>
            <ScrollProgress />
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
