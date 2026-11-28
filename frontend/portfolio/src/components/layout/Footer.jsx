import Link from 'next/link'
import BrandMark from '../brand/BrandMark'

export default function Footer() {
  return (
    <footer className="brand-footer">
      <div className="brand-container">
        <div className="footer-top">
          <Link href="/" aria-label="MG, home">
            <BrandMark />
          </Link>
          <p className="footer-tagline">Studio digitale indipendente.</p>
        </div>
        <div className="footer-bottom">
          <span>MG — Mattia Giuliani</span>
          <nav aria-label="Footer">
            <Link href="/#servizi">Servizi</Link>
            <Link href="/#progetti">Progetti</Link>
            <Link href="/#studio">Studio</Link>
            <Link href="/#contatti">Contatti ↗</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
