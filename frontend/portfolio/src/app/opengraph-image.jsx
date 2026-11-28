import { ImageResponse } from 'next/og'

export const alt =
  'MG — Studio digitale indipendente. Siti web per piccole e medie imprese.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function SocialImage() {
  return new ImageResponse(
    <div
      style={{
        background: '#101c34',
        color: '#fff',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: '70px 80px',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        <span style={{ fontSize: 66, fontWeight: 700, letterSpacing: -5 }}>
          MG
        </span>
        <span style={{ fontSize: 19, color: '#b8cdf1' }}>
          STUDIO DIGITALE INDIPENDENTE
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          fontSize: 61,
          lineHeight: 1.12,
          letterSpacing: -2,
        }}
      >
        <span>Progetto e sviluppo siti web</span>
        <span>per piccole e medie imprese.</span>
      </div>
      <div
        style={{
          fontSize: 23,
          color: '#b8cdf1',
          display: 'flex',
          borderTop: '1px solid #53617a',
          paddingTop: 25,
        }}
      >
        Mattia Giuliani — Design e sviluppo, in prima persona.
      </div>
    </div>,
    size
  )
}
