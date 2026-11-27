import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../config';
import {
  filterProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getAdjacentProjects,
  estimateReadingTimeMinutes,
  contactSchema,
} from './portfolio';

test('filterProjects returns all projects when filter is All', () => {
  const result = filterProjects(siteConfig.projects, 'All');
  assert.equal(result.length, siteConfig.projects.length);
});

test('filterProjects filters accurately by category', () => {
  const fullstack = filterProjects(siteConfig.projects, 'Full-stack');
  assert.ok(fullstack.length >= 1);
  assert.ok(fullstack.every((p) => p.category === 'Full-stack'));

  const tools = filterProjects(siteConfig.projects, 'Tools');
  assert.ok(tools.length >= 1);
  assert.ok(tools.every((p) => p.category === 'Tools'));
});

test('getFeaturedProjects returns the top 3 featured projects', () => {
  const featured = getFeaturedProjects(siteConfig.projects, 3);
  assert.equal(featured.length, 3);
  assert.ok(featured.every((p) => p.featured === true));
});

test('getProjectBySlug locates existing project and returns undefined for unknown slug', () => {
  const found = getProjectBySlug(siteConfig.projects, 'pulseboard-observability');
  assert.ok(found);
  assert.equal(found?.slug, 'pulseboard-observability');

  const missing = getProjectBySlug(siteConfig.projects, 'non-existent-slug');
  assert.equal(missing, undefined);
});

test('getAdjacentProjects wraps around cleanly for first and last projects', () => {
  const first = siteConfig.projects[0];
  const last = siteConfig.projects[siteConfig.projects.length - 1];

  const fromFirst = getAdjacentProjects(siteConfig.projects, first.slug);
  assert.equal(fromFirst.previous?.slug, last.slug);
  assert.equal(fromFirst.next?.slug, siteConfig.projects[1].slug);

  const fromLast = getAdjacentProjects(siteConfig.projects, last.slug);
  assert.equal(fromLast.next?.slug, first.slug);
});

test('estimateReadingTimeMinutes calculates positive reading duration', () => {
  assert.equal(estimateReadingTimeMinutes('short note'), 1);
  const longText = Array.from({ length: 450 }, () => 'architecture').join(' ');
  assert.equal(estimateReadingTimeMinutes(longText), 3);
});

test('contactSchema rejects invalid input and accepts valid messages', () => {
  const invalid = contactSchema.safeParse({
    name: 'A',
    email: 'not-an-email',
    message: 'hi',
  });
  assert.equal(invalid.success, false);

  const valid = contactSchema.safeParse({
    name: 'Elena Rostova',
    email: 'elena@acme.dev',
    message: 'We are hiring a Senior Full-Stack Engineer to lead our Next.js platform.',
  });
  assert.equal(valid.success, true);
});
