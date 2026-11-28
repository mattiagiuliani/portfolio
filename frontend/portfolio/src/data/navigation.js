// Shared navigation for retained components; public home uses StudioHeader.
export const navLinks = [
  { label: 'Servizi', href: '#servizi' },
  { label: 'Progetti', href: '#progetti' },
  { label: 'Metodo', href: '#metodo' },
  { label: 'Studio', href: '#studio' },
  { label: 'Contatti', href: '#contatti' },
]
export const sectionIds = navLinks.map((link) => link.href.slice(1))
