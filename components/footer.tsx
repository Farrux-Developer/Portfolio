import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Youtube,
} from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { siteConfig, type LocaleCode } from '@/config';

export async function Footer() {
  const locale = (await getLocale()) as LocaleCode;
  const tFooter = await getTranslations('footer');
  const tNav = await getTranslations('nav');
  const tCta = await getTranslations('ctaBanner');

  const ownerName =
    locale === 'ru'
      ? siteConfig.owner.nameRu
      : locale === 'uz'
        ? siteConfig.owner.nameUz
        : siteConfig.owner.nameEn;

  const socials = [
    { label: 'GitHub', href: siteConfig.socials.github, Icon: Github },
    { label: 'LinkedIn', href: siteConfig.socials.linkedin, Icon: Linkedin },
    { label: 'Telegram', href: siteConfig.socials.telegramDm, Icon: Send },
    { label: 'YouTube', href: siteConfig.socials.youtube, Icon: Youtube },
    { label: 'WhatsApp', href: siteConfig.owner.whatsappHref, Icon: MessageCircle },
    { label: 'Email', href: siteConfig.socials.email, Icon: Mail },
  ];

  return (
    <footer className="relative z-10 border-t border-zinc-200 bg-white pt-20 pb-12 dark:border-zinc-800 dark:bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Monumental editorial CTA echoing CORE-CODE */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            {tCta('kicker')}
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            {tCta('headingBefore')}
            <span className="font-serif font-normal italic text-zinc-700 dark:text-zinc-300">
              {tCta('headingItalic')}
            </span>
            {tCta('headingAfter')}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
            {tCta('body')}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/order"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-zinc-950 px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <span>{tCta('primary')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={siteConfig.socials.telegramDm}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3 text-sm font-medium text-zinc-800 transition-colors duration-150 hover:border-zinc-950 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-500"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{tCta('secondary')}</span>
            </a>
          </div>
        </div>

        <div className="grid gap-8 border-t border-zinc-200 pt-10 md:grid-cols-12 dark:border-zinc-800">
          <div className="md:col-span-4">
            <p className="font-display text-sm font-bold tracking-[0.16em] text-zinc-950 dark:text-white">
              {siteConfig.owner.shortBrand}
            </p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {ownerName}
            </p>
            <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {tFooter('tagline')}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {tFooter('navHeading')}
            </p>
            <nav aria-label="Footer navigation" className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link href="/services" className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white">
                {tNav('services')}
              </Link>
              <Link href="/work" className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white">
                {tNav('work')}
              </Link>
              <Link href="/about" className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white">
                {tNav('about')}
              </Link>
              <Link href="/order" className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white">
                {tNav('orderCta')}
              </Link>
              <Link href="/privacy" className="text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white">
                {tFooter('privacy')}
              </Link>
            </nav>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {tFooter('connectHeading')}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {socials.map(({ label, href, Icon }) => {
                const isExternal = href.startsWith('http');
                return (
                  <a
                    key={label}
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    title={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-200/80 pt-6 text-center text-xs text-zinc-500 md:text-left dark:border-zinc-800/80 dark:text-zinc-400">
          © {new Date().getFullYear()} {tFooter('rights')}
        </div>
      </div>
    </footer>
  );
}
