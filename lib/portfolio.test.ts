import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../config';
import { dictionaries, LOCALES } from '../config/i18n';
import { calculateEstimate, formatUsd } from './calculator';
import {
  filterProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getAdjacentProjects,
  estimateReadingTimeMinutes,
  contactSchema,
} from './portfolio';

test('trilingual dictionaries contain all non-empty localized keys for uz, ru, us', () => {
  assert.equal(LOCALES.length, 3);
  for (const loc of ['uz', 'ru', 'us'] as const) {
    const d = dictionaries[loc];
    assert.ok(d.hero.titleBefore.length > 0);
    assert.ok(d.hero.titleGradient.length > 0);
    assert.equal(d.hero.roles.length, 3);
    assert.ok(d.calculator.lockSpecCta.length > 0);
    assert.ok(d.nav.projects.length > 0);
  }
});

test('siteConfig contains exactly 4 projects with zero HabitTracker traces', () => {
  assert.equal(siteConfig.projects.length, 4);
  assert.deepEqual(
    siteConfig.projects.map((p) => p.slug),
    ['umomax', 'kinora', 'repoaudit', 'play-learn']
  );

  const serialized = JSON.stringify(siteConfig).toLowerCase();
  assert.equal(serialized.includes('habit'), false);

  const featured = getFeaturedProjects(siteConfig.projects, 3);
  assert.equal(featured.length, 3);
  assert.deepEqual(
    featured.map((p) => p.slug),
    ['umomax', 'kinora', 'repoaudit']
  );
});

test('filterProjects recalculates cleanly for All, Full-stack, Frontend, and Tools', () => {
  assert.equal(filterProjects(siteConfig.projects, 'All').length, 4);
  assert.equal(filterProjects(siteConfig.projects, 'Full-stack').length, 1);
  assert.equal(filterProjects(siteConfig.projects, 'Frontend').length, 2);
  const tools = filterProjects(siteConfig.projects, 'Tools');
  assert.equal(tools.length, 1);
  assert.equal(tools[0].slug, 'repoaudit');
});

test('getProjectBySlug and getAdjacentProjects navigate cleanly', () => {
  const kinora = getProjectBySlug(siteConfig.projects, 'kinora');
  assert.ok(kinora);
  assert.equal(kinora?.githubUrl, 'https://github.com/Farrux-Developer/Kinora');

  const adj = getAdjacentProjects(siteConfig.projects, 'repoaudit');
  assert.equal(adj.next?.slug, 'play-learn');
});

test('calculateEstimate computes accurate USD budget and timeline across tiers', () => {
  const minimal = calculateEstimate({
    solutionType: 'promo',
    complexity: 'minimalist',
    pageScale: 'landing',
    addons: [],
  });
  assert.equal(minimal.totalUsd, 2500);
  assert.equal(minimal.estimatedWeeks, 3);
  assert.equal(minimal.workingDays, 15);

  const complexSaas = calculateEstimate({
    solutionType: 'saas',
    complexity: 'immersive',
    pageScale: 'portal',
    addons: ['i18n', 'seo', 'payments'],
  });
  // (5800 + 3400) * 1.55 + (450 + 600 + 750) = 14260 + 1800 = 16060
  assert.equal(complexSaas.totalUsd, 16060);
  assert.equal(formatUsd(complexSaas.totalUsd), '$16,060');
  assert.ok(complexSaas.estimatedWeeks >= 12);
});

test('estimateReadingTimeMinutes and contactSchema validate properly', () => {
  assert.equal(estimateReadingTimeMinutes('one two three'), 1);
  const bad = contactSchema.safeParse({ name: 'A', email: 'bad', message: 'short' });
  assert.equal(bad.success, false);
  const good = contactSchema.safeParse({
    name: 'Farrux Partner',
    email: 'partner@company.com',
    message: 'Looking to collaborate on a Next.js + PostgreSQL architecture.',
  });
  assert.equal(good.success, true);
});
