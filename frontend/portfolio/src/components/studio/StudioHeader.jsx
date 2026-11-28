'use client'

import Image from 'next/image'
import { useState, useRef } from 'react'

const links = [
  ['Servizi', '#servizi'],
  ['Progetti', '#progetti'],
  ['Metodo', '#metodo'],
  ['Studio', '#studio'],
]

export default function StudioHeader() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  function handleKeyDown(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current?.focus()
    }
  }
  return (
    <>
      <a className="mg-skip" href="#contenuto">
        Vai al contenuto
      </a>
      <header className="mg-header" id="inizio" onKeyDown={handleKeyDown}>
        <div className="mg-container mg-header-inner">
          <a
            href="/#inizio"
            className="mg-brand"
            aria-label="MG — Studio digitale, home"
          >
            <Image
              src="/brand/mg-logo.webp"
              alt="MG"
              width={76}
              height={42}
              priority
            />
            <span>
              Studio digitale
              <br />
              indipendente
            </span>
          </a>
          <button
            className="mg-menu-toggle"
            ref={toggle}
            aria-expanded={open}
            aria-controls="mg-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? 'Chiudi' : 'Menu'}{' '}
            <span aria-hidden="true">{open ? '−' : '+'}</span>
          </button>
          <nav
            id="mg-navigation"
            aria-label="Navigazione principale"
            className={open ? 'mg-nav mg-nav-open' : 'mg-nav'}
          >
            {links.map(([label, href]) => (
              <a href={href} key={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a
              className="mg-nav-contact"
              href="#contatti"
              onClick={() => setOpen(false)}
            >
              Parliamone <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}
