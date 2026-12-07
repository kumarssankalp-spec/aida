import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

/* The share picture for the Avox page, in Avox's own colours. */

export const alt = 'Avox by AIDA: WhatsApp for business, made simple';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const logo = await readFile(join(process.cwd(), 'public/products/avox/logo.png'));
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
            'radial-gradient(circle at 90% 10%, rgba(212,124,98,0.35), transparent 45%), radial-gradient(circle at 0% 100%, rgba(47,125,86,0.30), transparent 50%), linear-gradient(135deg, #e4f1e9 0%, #f4f1ec 55%, #f6dccf 100%)',
          color: '#101828',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <img src={logoSrc} width={84} height={84} alt="" />
          <div style={{ display: 'flex', fontSize: 44, fontWeight: 600, letterSpacing: -1, color: '#1c3b2a' }}>Avox</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', fontSize: 78, fontWeight: 500, letterSpacing: -2, lineHeight: 1.05, maxWidth: 1000 }}>
            WhatsApp for business, made simple.
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#364153', maxWidth: 960 }}>
            A shared inbox, automations and broadcasts on the WhatsApp Business number you already use.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', fontSize: 26, color: '#2f7d56', fontWeight: 600 }}>aidacorp.in/products/avox</div>
          <div style={{ display: 'flex', fontSize: 24, color: '#4a5565' }}>A product by AIDA Corporation</div>
        </div>
      </div>
    ),
    size
  );
}
