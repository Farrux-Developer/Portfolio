'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Code2, Menu, Search, X } from 'lucide-react';
import { siteConfig } from '@/config';
import { useLanguage } from '@/components/language-provider';
import { LanguageSwitcher } from '@/components/language-switcher';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [openForPath, setOpenForPath] = React.useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const toggleMobile = () =>
    setOpenForPath((prev) => (prev === pathname ? null : pathname));

  const navItems = [
    { label: t.nav.projects, href: '/projects' },
    { label: t.nav.calculator, href: '/#calculator' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.blog, href: '/blog' },
  ];

  const openCommandPalette = () => {
    window.dispatchEvent(new Event('farrux-open-command'));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#0F172A]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand mark */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-display text-sm font-bold tracking-wider text-slate-900 dark:text-[#F8FAFC]">
            {siteConfig.brandMark}
          </span>
        </Link>

        {/* Zone 2: Single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive =
              item.href !== '/#calculator' &&
              (pathname === item.href || pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
                  isActive
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-[#F8FAFC]'
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-indigo-600 dark:bg-indigo-400"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Quick Command + Theme + Primary CTA */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={openCommandPalette}
            aria-label={`${t.nav.commandHint} (Ctrl+K)`}
            title={`${t.nav.commandHint} (⌘K)`}
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 font-mono text-xs text-slate-600 transition-colors duration-150 hover:border-indigo-500/50 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 lg:inline-flex dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-indigo-400"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>⌘K</span>
          </button>

          <ThemeToggle />

          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">
              <span>{t.nav.startProject}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>

          <button
            type="button"
            onClick={toggleMobile}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 md:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-[#0F172A]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenForPath(null)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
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
              className="flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-left text-base font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.commandHint} (⌘K)</span>
            </button>
            <Link
              href="/contact"
              onClick={() => setOpenForPath(null)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <span>{t.nav.startProject}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
