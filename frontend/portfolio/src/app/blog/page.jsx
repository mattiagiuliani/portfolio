import { notFound } from 'next/navigation'

export const metadata = {
  title: 'Pagina non disponibile',
  robots: { index: false, follow: false },
}

export default function RetiredBlog() {
  notFound()
}
