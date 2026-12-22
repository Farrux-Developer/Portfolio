'use client';

import * as React from 'react';
import { FileText, Menu, Search, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { usePathname } from '@/i18n/navigation';
import { Link } from '@/components/link';
import { siteConfig } from '@/config';
import { LanguageSwitcher } from '@/components/language-switcher';
import { ThemeToggle } from '@/components/theme-toggle';
import { ButtonLink } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const iconButton =
  'inline-flex h-9 items-center justify-center rounded-lg border border-line bg-card text-strong transition-colors duration-150 hover:border-ink hover:text-ink';

function openCommandPalette() {
  window.dispatchEvent(new Event('farrux-open-command'));
}

export function Navbar() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = React.useState<string | null>(null);
  const mobileOpen = openForPath === pathname;
  const closeMobile = () => setOpenForPath(null);

  /* The contact section closes every page, so its link never leaves the page. */
  const navItems = [
    { label: t('work'), href: '/work' },
    { label: t('process'), href: '/#process' },
    { label: t('about'), href: '/about' },
    { label: t('contact'), href: '#contact' },
  ];

  return (
    <header className="site-header sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
      <div aria-hidden="true" className="scroll-progress" />
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="text-sm font-bold tracking-[0.16em] whitespace-nowrap text-ink"
        >
          {siteConfig.owner.shortBrand}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map(({ label, href }) => {
            const isActive = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <NavLink
                key={href}
                href={href}
                aria-current={pathname === href ? 'page' : undefined}
                className={cn(
                  'underline-draw py-1 text-sm font-medium whitespace-nowrap transition-colors duration-150',
                  isActive ? 'is-active text-ink' : 'text-soft hover:text-ink'
                )}
              >
                {label}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={openCommandPalette}
            aria-label={`⌘K — ${t('commandHint')}`}
            title={t('commandHint')}
            className={cn(iconButton, 'hidden gap-1.5 px-2.5 font-mono text-xs lg:inline-flex')}
          >
            <Search className="size-3.5" aria-hidden="true" />
            ⌘K
          </button>

          <ThemeToggle />

          <ButtonLink
            href={siteConfig.owner.resumeUrl}
            size="sm"
            className="hidden rounded-lg sm:inline-flex"
          >
            <FileText className="size-3.5" aria-hidden="true" />
            {t('cv')}
          </ButtonLink>

          <button
            type="button"
            onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t('closeMenu') : t('openMenu')}
            className={cn(iconButton, 'size-10 md:hidden')}
          >
            {mobileOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-line bg-paper px-4 py-4 shadow-raised md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            data-reveal="group"
            data-shown
            className="flex flex-col"
          >
            {navItems.map(({ label, href }) => (
              <NavLink
                key={href}
                href={href}
                onClick={closeMobile}
                className="flex min-h-12 items-center border-b border-line px-1 text-lg font-semibold text-ink"
              >
                {label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                closeMobile();
                openCommandPalette();
              }}
              className="flex min-h-12 items-center gap-2.5 px-1 text-left font-medium text-soft"
            >
              <Search className="size-4" aria-hidden="true" />
              {t('commandHint')}
            </button>
            <ButtonLink
              href={siteConfig.owner.resumeUrl}
              onClick={closeMobile}
              className="mt-2"
            >
              <FileText className="size-4" aria-hidden="true" />
              {t('cv')}
            </ButtonLink>
          </nav>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, ...props }: React.ComponentProps<'a'> & { href: string }) {
  return href.startsWith('#') ? (
    <a href={href} {...props} />
  ) : (
    <Link href={href} {...props} />
  );
}
