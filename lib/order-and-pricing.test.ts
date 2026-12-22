import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  calculateOrderEstimate,
  formatEstimateAmount,
} from '../config/pricing.config';
import {
  buildMailtoOrderHref,
  checkSlidingWindowRateLimit,
  escapeTelegramHtml,
  formatOrderEmailText,
  formatTelegramOrderHtml,
  generateOrderReference,
} from './order-helpers';
import { orderSubmissionSchema } from './order-schema';
import { buildCanonicalAlternates, buildLocalizedPath } from './seo';

test('calculateOrderEstimate scales pricing and delivery timeline by tier & integrations', () => {
  const base = calculateOrderEstimate({
    projectType: 'landing-page',
    designTier: 'essential',
    timeline: 'standard',
    integrations: [],
  });
  const upgraded = calculateOrderEstimate({
    projectType: 'landing-page',
    designTier: 'flagship-3d',
    timeline: 'priority',
    integrations: ['multilang', 'payme-click'],
  });

  assert.equal(base.totalUsd, 750);
  assert.equal(base.estimatedWeeks, 2);
  assert.equal(base.workingDays, 10);
  assert.ok(upgraded.totalUsd > base.totalUsd);
  assert.ok(upgraded.totalUzs >= upgraded.totalUsd * 10000);
});

test('formatEstimateAmount outputs formatted USD and UZS values', () => {
  assert.equal(formatEstimateAmount(1200, 'USD'), '$1,200');
  const uzs = formatEstimateAmount(1000, 'UZS');
  assert.ok(uzs.endsWith('UZS'));
});

test('escapeTelegramHtml sanitizes HTML special characters safely', () => {
  const escaped = escapeTelegramHtml(`<script>alert("x&y")</script>`);
  assert.equal(
    escaped,
    '&lt;script&gt;alert(&quot;x&amp;y&quot;)&lt;/script&gt;'
  );
  assert.ok(!escaped.includes('<'));
  assert.ok(!escaped.includes('>'));
});

test('generateOrderReference builds deterministic FD-YYMMDD-XXXX format', () => {
  const ref = generateOrderReference(new Date('2026-11-28T10:00:00Z'));
  assert.match(ref, /^FD-261128-[A-Z0-9]{4}$/);
});

test('formatTelegramOrderHtml escapes user-supplied fields cleanly', () => {
  const payload = orderSubmissionSchema.parse({
    projectType: 'business-website',
    designTier: 'interactive',
    timeline: 'standard',
    integrations: ['multilang', 'telegram-bot'],
    budgetBracket: '1k-3k',
    currency: 'USD',
    name: 'Aziz <Admin>',
    company: 'Studio & Co',
    contactChannel: 'telegram',
    contactValue: '@aziz_dev',
    email: 'aziz@example.com',
    notes: 'Need an EN/RU/UZ website with fast SEO and <b>security</b>.',
    locale: 'ru',
    websiteUrl: '',
  });

  const html = formatTelegramOrderHtml('FD-261128-AB12', payload);
  assert.ok(html.includes('FD-261128-AB12'));
  assert.ok(html.includes('Aziz &lt;Admin&gt;'));
  assert.ok(html.includes('Studio &amp; Co'));
  assert.ok(!html.includes('<b>security</b>'));
});

test('orderSubmissionSchema rejects short invalid inputs', () => {
  const bad = orderSubmissionSchema.safeParse({
    projectType: 'landing-page',
    designTier: 'essential',
    timeline: 'standard',
    integrations: [],
    budgetBracket: 'unsure',
    currency: 'USD',
    name: 'A',
    contactChannel: 'telegram',
    contactValue: 'x',
    notes: 'short',
    locale: 'en',
  });
  assert.equal(bad.success, false);
});

test('checkSlidingWindowRateLimit blocks after maxRequests threshold', async () => {
  const key = `unit-test-${Date.now()}`;
  for (let i = 0; i < 3; i++) {
    const res = await checkSlidingWindowRateLimit(key, 3, 60_000);
    assert.equal(res.allowed, true);
  }
  const fourth = await checkSlidingWindowRateLimit(key, 3, 60_000);
  assert.equal(fourth.allowed, false);
  assert.equal(fourth.remaining, 0);
});

test('SEO locale helpers generate clean as-needed URLs and alternates', () => {
  assert.equal(buildLocalizedPath('en', '/'), '/');
  assert.equal(buildLocalizedPath('en', '/work/kinora'), '/work/kinora');
  assert.equal(buildLocalizedPath('ru', '/work/kinora'), '/ru/work/kinora');
  assert.equal(buildLocalizedPath('uz', '/order'), '/uz/order');

  const alternates = buildCanonicalAlternates('ru', '/services/landing-page');
  assert.ok(alternates?.canonical?.toString().endsWith('/ru/services/landing-page'));
  assert.ok(alternates?.languages?.uz?.toString().endsWith('/uz/services/landing-page'));
  assert.ok(alternates?.languages?.['x-default']?.toString().endsWith('/services/landing-page'));
});

test('formatOrderEmailText and buildMailtoOrderHref target farruxwebsitedeveloper@gmail.com with structured brief', () => {
  const payload = orderSubmissionSchema.parse({
    projectType: 'web-app-dashboard',
    designTier: 'interactive',
    timeline: 'standard',
    integrations: ['multilang', 'payme-click'],
    budgetBracket: '3k-7k',
    currency: 'USD',
    name: 'Sardor Karimov',
    company: 'Tashkent Tech',
    contactChannel: 'telegram',
    contactValue: '@sardor_k',
    email: 'sardor@example.com',
    notes: 'Building a bilingual B2B portal with Payme checkout and role-based dashboard.',
    locale: 'uz',
    websiteUrl: '',
  });

  const text = formatOrderEmailText('FD-261128-XY12', payload);
  assert.ok(text.includes('New Website Order · FD-261128-XY12'));
  assert.ok(text.includes('Client: Sardor Karimov (Tashkent Tech)'));
  assert.ok(text.includes('Preferred channel: telegram — @sardor_k'));
  assert.ok(text.includes('Integrations: multilang, payme-click'));

  const mailto = buildMailtoOrderHref('FD-261128-XY12', payload);
  assert.ok(
    mailto.startsWith('mailto:farruxwebsitedeveloper@gmail.com?subject=')
  );
  assert.ok(mailto.includes('FD-261128-XY12'));
  assert.ok(mailto.includes(encodeURIComponent('Sardor Karimov')));
  assert.ok(mailto.includes(encodeURIComponent('web-app-dashboard')));
  assert.ok(mailto.includes(encodeURIComponent('@sardor_k')));

  const customMailto = buildMailtoOrderHref(
    'FD-261128-XY12',
    payload,
    'custom@example.com'
  );
  assert.ok(customMailto.startsWith('mailto:custom@example.com?subject='));
});


