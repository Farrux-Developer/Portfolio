'use client';

import type { ComponentProps } from 'react';
import { Link as LocaleLink, usePathname, useRouter } from '@/i18n/navigation';
import { runPageTransition } from '@/lib/page-transition';

type LinkProps = Omit<ComponentProps<typeof LocaleLink>, 'href' | 'locale'> & {
  href: string;
};

/** A link inside the site. It keeps the visitor's language and animates the page change. */
export function Link({ href, ...props }: LinkProps) {
  const router = useRouter();
  const pathname = usePathname();
  const staysHere = href.split(/[?#]/)[0] === pathname;

  return (
    <LocaleLink
      href={href}
      onNavigate={(event) => {
        if (staysHere) return;
        event.preventDefault();
        runPageTransition(() => router.push(href), href);
      }}
      {...props}
    />
  );
}
