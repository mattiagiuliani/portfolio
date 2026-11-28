import Image from 'next/image'

export default function BrandMark({ compact = false }) {
  return (
    <span className="brand-signature">
      <Image
        src="/brand/mg-logo.webp"
        alt="MG"
        width={80}
        height={40}
        className="brand-mark"
      />
      {!compact && (
        <span className="brand-wordmark">
          MG<span>STUDIO DIGITALE INDIPENDENTE</span>
        </span>
      )}
    </span>
  )
}
