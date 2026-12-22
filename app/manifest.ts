import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.owner.name.en} — Full-Stack Web Architect`,
    short_name: siteConfig.owner.shortBrand,
    description:
      'Websites, custom Next.js apps, Payme/Click payment flows, and data automation portals by Farrux Igamberdiev.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFFFF',
    theme_color: '#09090B',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
