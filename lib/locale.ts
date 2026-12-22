import { hasLocale } from 'next-intl';
import { routing, type AppLocale } from '@/i18n/routing';

export type LocalePageProps<Params extends object = object> = {
  params: Promise<{ locale: string } & Params>;
};

/** The locale from the URL, or English when it is not one we support. */
export function toLocale(value: string): AppLocale {
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale;
}
