import Link from 'next/link'

export default function NotFound() {
  return (
    <main style={{ maxWidth: 720, margin: '15vh auto', padding: 28 }}>
      <p>MG / 404</p>
      <h1
        style={{
          fontSize: 'clamp(32px, 6vw, 54px)',
          lineHeight: 1.15,
          marginBlock: 25,
        }}
      >
        Questa pagina non è disponibile.
      </h1>
      <p>
        I contenuti del precedente portfolio non fanno più parte del sito
        pubblico.
      </p>
      <Link
        href="/"
        style={{
          display: 'inline-block',
          marginTop: 28,
          textDecoration: 'underline',
        }}
      >
        Scopri lo studio MG →
      </Link>
    </main>
  )
}
