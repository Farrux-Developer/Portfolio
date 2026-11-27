import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/config';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/components/language-provider';
import { CommandPalette } from '@/components/command-palette';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

const headingFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const bodyFont = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-body',
  display: 'swap',
});

const codeFont = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-code',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.socials.github }],
  creator: siteConfig.name,
  alternates: {
    canonical: '/',
  },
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
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.brandMark} · ${siteConfig.name}`,
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ru_RU', 'uz_UZ'],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: siteConfig.name,
      alternateName: siteConfig.githubUsername,
      url: siteConfig.siteUrl,
      email: siteConfig.email,
      jobTitle: 'Full-Stack Web Architect',
      knowsAbout: [
        'Next.js',
        'React 19',
        'TypeScript',
        'PostgreSQL',
        'Technical SEO',
        'Three.js',
      ],
      sameAs: [
        siteConfig.socials.github,
        siteConfig.socials.linkedin,
        siteConfig.socials.telegram,
        siteConfig.socials.youtube,
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: `${siteConfig.brandMark} — ${siteConfig.name}`,
      url: siteConfig.siteUrl,
      inLanguage: ['en', 'ru', 'uz'],
    },
  ];

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${headingFont.variable} ${bodyFont.variable} ${codeFont.variable}`}
    >
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-indigo-600 selection:text-white dark:bg-[#0F172A] dark:text-[#F8FAFC]">
        <ThemeProvider>
          <LanguageProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
            >
              Skip to main content
            </a>
            <div className="relative flex min-h-screen flex-col bg-swiss-grid">
              <Navbar />
              <CommandPalette />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
          </LanguageProvider>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
