import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config';

export const runtime = 'edge';
export const alt = `${siteConfig.brandMark} — ${siteConfig.name} · Full-Stack Web Architect`;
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
          border: '1px solid #1E293B',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '24px',
            fontWeight: 700,
            letterSpacing: '0.08em',
          }}
        >
          <span style={{ color: '#818CF8' }}>{siteConfig.brandMark} · WEB ARCHITECT</span>
          <span style={{ color: '#94A3B8', fontWeight: 500 }}>
            github.com/{siteConfig.githubUsername}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            Production web apps engineered to ship fast &amp; scale cleanly
          </div>
          <div
            style={{
              fontSize: '26px',
              color: '#CBD5E1',
              maxWidth: '920px',
              lineHeight: 1.4,
            }}
          >
            UMOMAX · KINORA · RepoAudit · Play-Learn
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            fontSize: '20px',
            color: '#94A3B8',
            borderTop: '1px solid #1E293B',
            paddingTop: '24px',
          }}
        >
          <span>UZ · RU · US</span>
          <span>·</span>
          <span>60 FPS Fluidity</span>
          <span>·</span>
          <span>Next.js + PostgreSQL</span>
          <span>·</span>
          <span>{siteConfig.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
