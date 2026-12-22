/** Public production address, used when the environment does not name one. */
export const FALLBACK_SITE_URL = 'https://portfolio-eaxi.vercel.app';

interface SiteUrlVars {
  APP_URL?: string;
  NEXT_PUBLIC_APP_URL?: string;
  /** Set by Vercel on every build: the project's shortest production domain. */
  VERCEL_PROJECT_PRODUCTION_URL?: string;
}

const isLocal = (url: string) =>
  /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(:|\/|$)/i.test(url);

/**
 * Address used for canonical links, sitemap, JSON-LD and link previews.
 * A localhost value copied into a Vercel environment is ignored, because it
 * would put unreachable links into every search result and shared preview.
 */
export function resolveSiteUrl(vars: SiteUrlVars): string {
  const onVercel = Boolean(vars.VERCEL_PROJECT_PRODUCTION_URL);
  const explicit = [vars.APP_URL, vars.NEXT_PUBLIC_APP_URL].find(
    (url) => url && !(onVercel && isLocal(url))
  );
  const url =
    explicit ??
    (onVercel
      ? `https://${vars.VERCEL_PROJECT_PRODUCTION_URL}`
      : FALLBACK_SITE_URL);

  return url.replace(/\/+$/, '');
}
