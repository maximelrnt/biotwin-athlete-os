import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #07111f 0%, #0d1d35 60%, #052e2b 100%)',
          color: '#f1f5f9',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: 24, color: '#38bdf8', letterSpacing: 4 }}>
          BIOTWIN ATHLETE OS V3
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>
            Arrête de lire des graphiques.
          </div>
          <div style={{ fontSize: 64, fontStyle: 'italic', color: '#34d399', lineHeight: 1.05 }}>
            Pilote ton corps.
          </div>
        </div>
        <div style={{ display: 'flex', gap: '36px', fontSize: 22, color: '#94a3b8' }}>
          <span>8 modules OS</span>
          <span>•</span>
          <span>5 thèmes live</span>
          <span>•</span>
          <span>Jumeau 3D multi-couches</span>
          <span>•</span>
          <span>Ignitron X-Ray #0D99FF</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
