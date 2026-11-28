import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import '../index.css'
import { siteUrl, isPreview, defaultDescription } from '../lib/seo'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'MG — Studio digitale indipendente', template: '%s | MG' },
  description: defaultDescription,
  robots: isPreview
    ? { index: false, follow: false }
    : { index: true, follow: true },
  icons: { icon: '/brand/mg-logo.webp', apple: '/brand/mattia-profile.webp' },
}

export const viewport = { themeColor: '#101c34', colorScheme: 'dark light' }

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body style={{ backgroundColor: '#101c34' }}>{children}</body>
    </html>
  )
}
