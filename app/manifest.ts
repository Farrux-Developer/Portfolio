import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.owner.name.en}, full-stack developer`,
    short_name: siteConfig.owner.shortBrand,
    description:
      'Projects, code and case studies by Farrux Igamberdiev, a full-stack developer in Tashkent.',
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
