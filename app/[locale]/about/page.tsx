import type { Metadata } from 'next';
import {
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { siteConfig, type LocaleCode } from '@/config';
import {
  buildBreadcrumbSchema,
  buildCanonicalAlternates,
  buildPersonSchema,
} from '@/lib/seo';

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

  return {
    title: tMeta('aboutTitle'),
    description: tMeta('aboutDescription'),
    alternates: buildCanonicalAlternates(resolvedLocale, '/about'),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolvedLocale: LocaleCode = hasLocale(routing.locales, locale)
    ? (locale as LocaleCode)
    : 'en';

  setRequestLocale(resolvedLocale);
  const t = await getTranslations('about');
  const tHero = await getTranslations('hero');

  const details = t.raw('details') as { label: string; text: string }[];
  const experienceItems = t.raw('experienceItems') as {
    title: string;
    desc: string;
  }[];

  const location =
    resolvedLocale === 'ru'
      ? siteConfig.owner.locationRu
      : resolvedLocale === 'uz'
        ? siteConfig.owner.locationUz
        : siteConfig.owner.locationEn;

  const contactLinks = [
    {
      label: 'Telegram DM',
      href: siteConfig.socials.telegramDm,
      Icon: Send,
      external: true,
    },
    {
      label: 'Email',
      href: siteConfig.socials.email,
      Icon: Mail,
      external: false,
    },
    {
      label: t('phoneAction'),
      href: siteConfig.owner.phoneHref,
      Icon: Phone,
      external: false,
    },
    {
      label: t('whatsappAction'),
      href: siteConfig.owner.whatsappHref,
      Icon: MessageCircle,
      external: true,
    },
    {
      label: 'GitHub',
      href: siteConfig.socials.github,
      Icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: siteConfig.socials.linkedin,
      Icon: Linkedin,
      external: true,
    },
    {
      label: 'Telegram Channel',
      href: siteConfig.socials.telegramChannel,
      Icon: Send,
      external: true,
    },
    {
      label: 'YouTube',
      href: siteConfig.socials.youtube,
      Icon: Youtube,
      external: true,
    },
  ];

  const structuredData = [
    buildPersonSchema(resolvedLocale),
    buildBreadcrumbSchema(
      [
        { name: 'Home', path: '/' },
        { name: t('kicker'), path: '/about' },
      ],
      resolvedLocale
    ),
  ];

  return (
    <div className="border-b border-zinc-200/80 bg-white py-14 sm:py-20 dark:border-zinc-800/80 dark:bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl border-b border-zinc-200 pb-10 dark:border-zinc-800">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            {t('profileKicker')} · {location}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            {t('headingBefore')}
            <span className="font-serif font-normal italic text-zinc-700 dark:text-zinc-300">
              {t('headingItalic')}
            </span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
            {t('lead')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/order"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-zinc-950 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>{tHero('primaryCta')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={siteConfig.owner.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{t('downloadCv')}</span>
            </a>
          </div>
        </header>

        <section className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              {t('focusTitle')}
            </h2>
            {details.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-zinc-200 bg-[#FCFBF9] p-6 dark:border-zinc-800 dark:bg-[#111111]"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-6">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              {t('experienceTitle')}
            </h2>
            {experienceItems.map((exp, idx) => (
              <div
                key={exp.title}
                className={
                  idx === 1
                    ? 'rounded-2xl border border-zinc-800 bg-[#111111] p-6 text-white'
                    : 'rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#141418]'
                }
              >
                <h3 className="font-display text-base font-bold">
                  {exp.title}
                </h3>
                <p
                  className={
                    idx === 1
                      ? 'mt-2 text-sm leading-relaxed text-zinc-300'
                      : 'mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400'
                  }
                >
                  {exp.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Direct Contact Channels — phone strictly inside tel:/wa.me */}
        <section className="mt-14 rounded-3xl border border-zinc-200 bg-[#FCFBF9] p-6 sm:p-8 dark:border-zinc-800 dark:bg-[#111111]">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {t('channelsTitle')}
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {contactLinks.map(({ label, href, Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="flex min-h-[48px] items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-500"
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                  <span>{label}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </div>
  );
}
