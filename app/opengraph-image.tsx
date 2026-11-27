import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config';

export const runtime = 'edge';
export const alt = `${siteConfig.name} — Full-Stack Developer`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0F172A',
          padding: '72px',
          color: '#F8FAFC',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '26px',
            color: '#818CF8',
            fontWeight: 600,
          }}
        >
          <span>{siteConfig.brandMark}</span>
          <span style={{ color: '#475569' }}>·</span>
          <span style={{ color: '#94A3B8' }}>github.com/{siteConfig.githubUsername}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
            }}
          >
            Full-Stack Developer &amp; Next.js Architect
          </div>
          <div
            style={{
              fontSize: '28px',
              color: '#CBD5E1',
              maxWidth: '900px',
              lineHeight: 1.4,
            }}
          >
            Shipping sub-second web products with React 19, TypeScript, and PostgreSQL.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            fontSize: '22px',
            color: '#94A3B8',
          }}
        >
          <span>Selected Case Studies</span>
          <span style={{ color: '#4F46E5' }}>·</span>
          <span>Engineering Blog</span>
          <span style={{ color: '#4F46E5' }}>·</span>
          <span>{siteConfig.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
