import { existsSync } from 'node:fs';
import { expect, test } from 'vitest';
import { siteConfig } from '@/config';
import { screenshotFiles } from './screenshots';

test.each(siteConfig.work.map(({ slug }) => slug))(
  '%s has its screenshots in every size and format',
  (slug) => {
    const files = (['desktop', 'mobile'] as const).flatMap((device) =>
      (['avif', 'webp'] as const).flatMap((format) => screenshotFiles(slug, device, format))
    );
    const missing = files.filter(({ src }) => !existsSync(`public${src}`));
    expect(missing, 'run "bun run images"').toEqual([]);
  }
);
