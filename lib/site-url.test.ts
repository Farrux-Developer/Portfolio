import { describe, expect, test } from 'vitest';
import { FALLBACK_SITE_URL, resolveSiteUrl } from './site-url';

describe('resolveSiteUrl', () => {
  test('prefers an explicit address and drops the trailing slash', () => {
    expect(
      resolveSiteUrl({
        APP_URL: 'https://farrux.dev/',
        VERCEL_PROJECT_PRODUCTION_URL: 'portfolio-eaxi.vercel.app',
      })
    ).toBe('https://farrux.dev');
  });

  test('falls back to the public variable', () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_APP_URL: 'https://farrux.dev' })).toBe(
      'https://farrux.dev'
    );
  });

  test('uses the production domain Vercel provides', () => {
    expect(
      resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: 'farrux.dev' })
    ).toBe('https://farrux.dev');
  });

  test('ignores a localhost address on a Vercel build', () => {
    expect(
      resolveSiteUrl({
        APP_URL: 'http://localhost:3000',
        NEXT_PUBLIC_APP_URL: 'http://127.0.0.1:3000',
        VERCEL_PROJECT_PRODUCTION_URL: 'portfolio-eaxi.vercel.app',
      })
    ).toBe('https://portfolio-eaxi.vercel.app');
  });

  test('keeps localhost for local builds', () => {
    expect(resolveSiteUrl({ APP_URL: 'http://localhost:3000' })).toBe(
      'http://localhost:3000'
    );
  });

  test('has a public default when nothing is configured', () => {
    expect(resolveSiteUrl({})).toBe(FALLBACK_SITE_URL);
    expect(FALLBACK_SITE_URL).toBe('https://portfolio-eaxi.vercel.app');
  });
});
