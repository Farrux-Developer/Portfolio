import 'react';
import type { routing } from '@/i18n/routing';
import type messages from './messages/en.json';

/* Typed locales and message keys: a wrong key fails `bun run typecheck`. */
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}

/* CSS variables in the style prop, for example style={{ '--order': 2 }}. */
declare module 'react' {
  interface CSSProperties {
    [variable: `--${string}`]: string | number | undefined;
  }
}
