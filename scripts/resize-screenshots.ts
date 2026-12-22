/*
 * Makes the smaller copies of every screenshot in public/images/work. The site
 * serves these plain files, so it needs no image service and no quota.
 *
 *   bun run images
 */
import { siteConfig } from '../config';
import { SMALLER_WIDTHS, type Device } from '../lib/screenshots';
import sharp from 'sharp';

for (const { slug } of siteConfig.work) {
  for (const device of Object.keys(SMALLER_WIDTHS) as Device[]) {
    const original = `public/images/work/${slug}-${device}`;

    for (const width of SMALLER_WIDTHS[device]) {
      const copy = sharp(`${original}.webp`).resize({ width });
      await copy.clone().avif({ quality: 60, effort: 7 }).toFile(`${original}-${width}.avif`);
      await copy.clone().webp({ quality: 82, effort: 6 }).toFile(`${original}-${width}.webp`);
    }
  }
  console.log(`${slug}: done`);
}
