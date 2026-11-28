'use client';

import * as React from 'react';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { siteConfig } from '@/config';
import { LanguageSwitcher } from '@/components/language-switcher';
import { ThemeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';

export function Navbar() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = React.useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const toggleMobile = () =>
    setOpenForPath((prev) => (prev === pathname ? null : pathname));

  const navItems = [
    { label: t('services'), href: '/services' },
    { label: t('work'), href: '/work' },
    { label: t('process'), href: '/#process' },
    { label: t('about'), href: '/about' },
  ];

  const openCommandPalette = () => {
    window.dispatchEvent(new Event('farrux-open-command'));
  };

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#09090B]/90">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center whitespace-nowrap font-display text-sm font-bold tracking-[0.16em] text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-white"
        >
          {siteConfig.owner.shortBrand}
        </Link>

        {/* Zone 2: Concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => {
            const isActive =
              !item.href.includes('#') &&
              (pathname === item.href || pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600',
                  isActive
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-zinc-950 dark:bg-white"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language, Theme, Command Trigger & Primary Order CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={openCommandPalette}
            aria-label={`⌘K — ${t('commandHint')}`}
            title={t('commandHint')}
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 font-mono text-xs text-zinc-600 transition-colors duration-150 hover:border-zinc-900 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 lg:inline-flex dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-white"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>⌘K</span>
          </button>

          <ThemeToggle />

          <Link
            href="/order"
            className="hidden h-9 shrink-0 items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 text-xs font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:inline-flex dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <span>{t('orderCta')}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={toggleMobile}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t('closeMenu') : t('openMenu')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-800 transition-colors hover:border-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 md:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-zinc-200 bg-white px-4 py-4 shadow-lg md:hidden dark:border-zinc-800 dark:bg-[#09090B]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenForPath(null)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpenForPath(null);
                openCommandPalette();
              }}
              className="flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-left text-base font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>{t('commandHint')}</span>
            </button>
            <Link
              href="/order"
              onClick={() => setOpenForPath(null)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950"
            >
              <span>{t('orderCta')}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
