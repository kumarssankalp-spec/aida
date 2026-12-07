import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

/*
 * The picture shown when a link to the site is shared (WhatsApp, LinkedIn,
 * X, Slack). Pages without their own share picture use this one.
 */

export const alt = 'AIDA Corporation: AI, Big Data, Technology and Digital Marketing';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const logo = await readFile(join(process.cwd(), 'public/aidalogo2.png'));
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background:
            'radial-gradient(circle at 85% 15%, rgba(89,25,193,0.18), transparent 45%), radial-gradient(circle at 10% 100%, rgba(255,87,34,0.14), transparent 45%)',
          backgroundColor: '#ffffff',
          color: '#101828',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <img src={logoSrc} width={88} height={88} alt="" />
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>AIDA Corporation</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: 76, fontWeight: 500, letterSpacing: -2, lineHeight: 1.05, maxWidth: 980 }}>
            Data, technology and strategy, working together.
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#4a5565' }}>
            AI · Big Data · Technology Services · Digital Marketing
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', fontSize: 26, color: '#5919C1', fontWeight: 600 }}>aidacorp.in</div>
          <div style={{ display: 'flex', height: 8, width: 180, borderRadius: 8, background: 'linear-gradient(90deg, #ff9a1f, #e5197d, #5919C1, #22d3ee)' }} />
        </div>
      </div>
    ),
    size
  );
}
