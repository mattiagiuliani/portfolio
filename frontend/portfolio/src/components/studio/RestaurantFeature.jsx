'use client'

import Image from 'next/image'
import { useState } from 'react'

const layouts = [
  {
    name: 'Tavolata unica',
    image: '/images/projects/restaurant/tavolata.png',
    alt: 'Anteprima della demo Lume di Corte: sala con una tavolata unica',
  },
  {
    name: 'Tavoli separati',
    image: '/images/projects/restaurant/separati.png',
    alt: 'La stessa sala della demo Lume di Corte allestita con tavoli separati',
  },
]

export default function RestaurantFeature({ demoUrl }) {
  const [layout, setLayout] = useState(0)
  return (
    <article className="mg-restaurant" aria-labelledby="restaurant-title">
      <div className="mg-restaurant-image">
        {layouts.map((item, index) => (
          <Image
            key={item.image}
            src={item.image}
            alt={index === layout ? item.alt : ''}
            aria-hidden={index !== layout}
            width={1536}
            height={1024}
            sizes="(max-width: 760px) 100vw, 90vw"
            className={index === layout ? 'mg-room mg-room-active' : 'mg-room'}
          />
        ))}
        <div className="mg-room-caption">
          <span>Lume di Corte</span>
          <span>Anteprima reale della demo</span>
        </div>
      </div>
      <div
        className="mg-layout-picker"
        role="group"
        aria-label="Allestimento della sala"
      >
        <span className="mg-label">Cambia prospettiva</span>
        {layouts.map((item, index) => (
          <button
            type="button"
            key={item.name}
            aria-pressed={layout === index}
            onClick={() => setLayout(index)}
          >
            {item.name}
            <span aria-hidden="true">{layout === index ? '●' : '○'}</span>
          </button>
        ))}
        <span className="mg-sr-only" role="status" aria-live="polite">
          Allestimento mostrato: {layouts[layout].name}
        </span>
      </div>
      <div className="mg-restaurant-copy">
        <div>
          <p className="mg-label">Concept dimostrativo MG / Ristorazione</p>
          <h3 id="restaurant-title">
            Una sala,
            <br />
            <em>due allestimenti.</em>
          </h3>
        </div>
        <div>
          <p className="mg-large-copy">
            Organizza una cena di gruppo, cambia la disposizione della sala e
            scopri come arriva la richiesta al ristoratore.
          </p>
          <p>
            Una tavolata unica o tavoli separati, i dettagli della serata e un
            riepilogo da controllare prima della richiesta dimostrativa.
          </p>
          {demoUrl ? (
            <a
              className="mg-button mg-button-light"
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Prova la demo <span aria-hidden="true">↗</span>
              <span className="mg-sr-only"> (nuova scheda)</span>
            </a>
          ) : (
            <p className="mg-demo-pending">Demo in preparazione.</p>
          )}
          <p className="mg-demo-note">
            È un concept dimostrativo: immagini illustrative, dati di esempio e
            nessuna prenotazione reale.
          </p>
        </div>
      </div>
    </article>
  )
}
