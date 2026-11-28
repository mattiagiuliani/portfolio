import Image from 'next/image'
import StudioHeader from '../components/studio/StudioHeader'
import CaseStudy from '../components/studio/CaseStudy'
import BrandIntro from '../components/studio/BrandIntro'
import RestaurantFeature from '../components/studio/RestaurantFeature'
import { studio, selectedWork } from '../data/studio'
import { pageMetadata, absoluteUrl, jsonLd } from '../lib/seo'
import './studio.css'

export const metadata = {
  ...pageMetadata({
    title: 'MG — Siti web per piccole e medie imprese',
    path: '/',
  }),
  title: { absolute: 'MG — Siti web per piccole e medie imprese' },
}

const services = [
  {
    number: '01',
    title: 'Sito aziendale',
    text: 'Uno spazio chiaro per raccontare la tua impresa, presentare ciò che fai e aiutare le persone a contattarti.',
    detail: 'Identità, contenuti, pagine e contatti.',
  },
  {
    number: '02',
    title: 'Catalogo digitale',
    text: 'Prodotti e servizi organizzati per essere esplorati. Schede leggibili, categorie e informazioni utili alla scelta.',
    detail: 'Cataloghi consultabili anche da telefono.',
  },
  {
    number: '03',
    title: 'Richiesta di preventivo',
    text: 'Un percorso per raccogliere le informazioni che ti servono: il servizio richiesto, le esigenze e i riferimenti del cliente.',
    detail: 'Moduli e flussi pensati per la tua attività.',
  },
]
const steps = [
  [
    'Brief',
    'Partiamo dalla tua impresa.',
    'Parliamo di obiettivi, persone e contenuti. Mettiamo a fuoco cosa deve fare il sito e cosa serve per costruirlo.',
  ],
  [
    'Prototipo',
    'Vedi la direzione, prima del codice.',
    'Ti mostro struttura e design delle pagine. Rivediamo insieme gerarchie, testi e percorso verso il contatto.',
  ],
  [
    'Sviluppo',
    'Lo provi mentre prende forma.',
    'Trasformo il prototipo in un sito funzionante. Ricevi un link di anteprima per provarlo su computer e telefono e condividere osservazioni.',
  ],
  [
    'Pubblicazione',
    'Controlliamo, poi andiamo online.',
    'Verifico navigazione, moduli e pagine sui diversi schermi. Dopo la tua revisione, pubblico il sito e ti mostro come gestirlo.',
  ],
]

export default function HomePage() {
  return (
    <div className="mg-site">
      <BrandIntro />
      <StudioHeader />
      <main id="contenuto">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'ProfessionalService',
                  '@id': absoluteUrl('/#studio'),
                  name: 'MG',
                  url: absoluteUrl('/'),
                  description: studio.description,
                  email: studio.email,
                  founder: { '@id': absoluteUrl('/#mattia') },
                  hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: 'Servizi web',
                    itemListElement: services.map(({ title }) => ({
                      '@type': 'OfferCatalog',
                      name: title,
                    })),
                  },
                },
                {
                  '@type': 'Person',
                  '@id': absoluteUrl('/#mattia'),
                  name: 'Mattia Giuliani',
                  url: absoluteUrl('/#studio'),
                  image: absoluteUrl('/brand/mattia-profile.webp'),
                },
              ],
            }),
          }}
        />
        <section className="mg-hero" aria-labelledby="hero-title">
          <div className="mg-container mg-hero-grid">
            <div className="mg-hero-copy">
              <p className="mg-label mg-hero-label">
                <span aria-hidden="true" /> Studio digitale indipendente
              </p>
              <h1 id="hero-title">
                Il tuo prossimo
                <br />
                passo, <em>sul web.</em>
              </h1>
              <p className="mg-proposition">
                Progetto e sviluppo siti web
                <br className="mg-desktop-break" /> per piccole e medie imprese.
              </p>
              <p className="mg-hero-note">
                Dalla prima idea al sito online.
                <br />
                Un unico interlocutore: Mattia Giuliani.
              </p>
              <div className="mg-actions">
                <a className="mg-button mg-button-light" href="#contatti">
                  Parliamo del tuo progetto <span aria-hidden="true">↗</span>
                </a>
                <a className="mg-text-link" href="#progetti">
                  Guarda i progetti <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <div className="mg-hero-art">
              <div className="mg-art-grid" aria-hidden="true" />
              <span className="mg-art-index mg-label" aria-hidden="true">
                MG / Design + sviluppo
              </span>
              <div className="mg-portrait-frame">
                <Image
                  src="/brand/mattia-profile.webp"
                  alt="Mattia Giuliani, fondatore di MG"
                  width={640}
                  height={800}
                  priority
                  sizes="(max-width: 760px) 80vw, 40vw"
                  className="mg-portrait"
                />
              </div>
              <div className="mg-portrait-caption">
                <span className="mg-caption-dot" aria-hidden="true" />
                <div>
                  Piacere, sono Mattia.
                  <small>Il volto e le mani dietro MG.</small>
                </div>
                <span aria-hidden="true">↗</span>
              </div>
              <span className="mg-art-corner" aria-hidden="true">
                01 — Diamo forma alle idee.
              </span>
            </div>
          </div>
          <div className="mg-container mg-hero-bottom">
            <span>Siti pensati per chi li usa.</span>
            <span>
              Design, sviluppo, cura dei dettagli.{' '}
              <span aria-hidden="true">↓</span>
            </span>
          </div>
        </section>
        <section
          id="progetti"
          className="mg-section mg-work"
          aria-labelledby="work-title"
        >
          <div className="mg-container">
            <div className="mg-section-heading mg-work-heading">
              <p className="mg-label">01 / Progetti da provare</p>
              <h2 id="work-title">
                Dalle idee
                <br />
                all’<em>esperienza.</em>
              </h2>
              <p>
                Un concept per la ristorazione e un progetto tecnico personale.
                Due modi diversi di dare forma a un’interazione.
              </p>
            </div>
            <RestaurantFeature demoUrl="https://mg-lume-di-corte.onrender.com/" />
            <div className="mg-technical-work">
              <p className="mg-label mg-technical-label">
                Sotto la superficie / Ricerca e sviluppo
              </p>
              {selectedWork.map((project) => (
                <CaseStudy key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
        <section
          id="servizi"
          className="mg-section mg-paper"
          aria-labelledby="services-title"
        >
          <div className="mg-container">
            <div className="mg-section-heading">
              <p className="mg-label">02 / Cosa posso fare per te</p>
              <h2 id="services-title">
                Il sito giusto parte
                <br />
                da ciò che <em>ti serve.</em>
              </h2>
              <p>
                Presentare la tua attività, rendere consultabile un catalogo o
                raccogliere una richiesta. Progettiamo il percorso intorno a un
                obiettivo concreto.
              </p>
            </div>
            <div className="mg-services">
              {services.map((service) => (
                <article className="mg-service" key={service.number}>
                  <div className="mg-service-top">
                    <span className="mg-label">{service.number}</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <div className="mg-service-detail">{service.detail}</div>
                </article>
              ))}
            </div>
            <div className="mg-service-note">
              <span aria-hidden="true">↳</span>
              <p>
                Hai già un sito? Possiamo partire da quello che funziona e
                ripensare ciò che oggi rende difficile usarlo.
              </p>
              <a className="mg-text-link" href="#contatti">
                Raccontami cosa ti serve <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
        <section
          id="metodo"
          className="mg-section mg-paper"
          aria-labelledby="method-title"
        >
          <div className="mg-container mg-method-grid">
            <div className="mg-method-intro">
              <p className="mg-label">03 / Come lavoriamo</p>
              <h2 id="method-title">
                Un percorso
                <br />
                chiaro.
                <br />
                <em>Insieme.</em>
              </h2>
              <p>
                Seguo direttamente design e sviluppo. Tu puoi vedere le scelte,
                provare il lavoro e dare un riscontro prima della pubblicazione.
              </p>
              <a className="mg-text-link" href="#contatti">
                Partiamo da una conversazione <span aria-hidden="true">↗</span>
              </a>
            </div>
            <ol className="mg-steps">
              {steps.map(([name, title, text], i) => (
                <li key={name}>
                  <span className="mg-step-index mg-label">0{i + 1}</span>
                  <div>
                    <p className="mg-label">{name}</p>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section
          id="studio"
          className="mg-section mg-about"
          aria-labelledby="about-title"
        >
          <div className="mg-container mg-about-grid">
            <div>
              <p className="mg-label">04 / Dietro la firma</p>
              <h2 id="about-title">
                MG è uno studio.
                <br />
                Io sono <em>Mattia.</em>
              </h2>
            </div>
            <div className="mg-about-copy">
              <p className="mg-large-copy">
                Credo in siti che si capiscono al primo sguardo e funzionano
                nell’uso quotidiano.
              </p>
              <p>
                Sono Mattia Giuliani. MG è il mio studio digitale indipendente:
                progetto le interfacce e scrivo il codice che le fa funzionare.
                Dal brief alla pubblicazione, parli direttamente con me.
              </p>
              <p>
                Mi interessa trovare una forma chiara per ciò che fai: scegliere
                cosa mettere in evidenza, rendere semplice la navigazione e
                curare quello che succede dopo un clic.
              </p>
              <span className="mg-signature">
                Mattia Giuliani <span aria-hidden="true">↗</span>
              </span>
            </div>
          </div>
        </section>
        <section
          id="contatti"
          className="mg-section mg-contact"
          aria-labelledby="contact-title"
        >
          <div className="mg-container">
            <p className="mg-label">05 / Il prossimo passo</p>
            <div className="mg-contact-grid">
              <div>
                <h2 id="contact-title">
                  Parliamo del
                  <br />
                  <em>tuo progetto.</em>
                </h2>
                <p>
                  Raccontami la tua attività, cosa vuoi realizzare
                  <br className="mg-desktop-break" /> e se hai già un sito da
                  cui partire.
                </p>
              </div>
              <div className="mg-contact-details">
                <span className="mg-label">Scrivimi direttamente</span>
                <a className="mg-email" href={`mailto:${studio.email}`}>
                  <Image
                    className="mg-contact-icon"
                    src="/brand/gmail.svg"
                    width={22}
                    height={22}
                    alt=""
                    aria-hidden="true"
                  />
                  <span className="mg-email-address">{studio.email}</span>
                  <span className="mg-email-arrow" aria-hidden="true">
                    &#8599;
                  </span>
                </a>
                <p>Scrivimi su WhatsApp</p>
                <a
                  className="mg-phone"
                  href={`https://wa.me/${studio.phone.replace(/\D/g, '')}`}
                  aria-label={`Scrivimi su WhatsApp al numero ${studio.phone}`}
                >
                  <svg
                    className="mg-contact-icon"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M20.52 3.48A11.89 11.89 0 0 0 12.05 0C5.47 0 .12 5.35.12 11.93c0 2.1.55 4.15 1.6 5.96L0 24l6.27-1.64a11.9 11.9 0 0 0 5.78 1.47h.01C18.63 23.83 24 18.48 24 11.9c0-3.18-1.24-6.17-3.48-8.42ZM12.06 21.8h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.97.99-3.63-.24-.37a9.87 9.87 0 0 1-1.51-5.25c0-5.46 4.44-9.9 9.9-9.9a9.82 9.82 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
                  </svg>
                  <span>{studio.phone}</span>
                </a>
                <a
                  className="mg-linkedin"
                  href={studio.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Mattia Giuliani su LinkedIn (si apre in una nuova scheda)"
                >
                  <Image
                    className="mg-contact-icon"
                    src="/brand/linkedin.svg"
                    width={22}
                    height={22}
                    alt=""
                    aria-hidden="true"
                  />
                  <span>Mattia Giuliani su LinkedIn</span>
                </a>
                <p className="mg-contact-note">
                  L’email si apre nella tua app di posta.
                  <br />
                  Puoi anche copiare l’indirizzo e scrivermi da lì.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="mg-footer">
        <div className="mg-container">
          <a href="#inizio" aria-label="MG, torna all’inizio">
            <Image src="/brand/mg-logo.webp" width={68} height={38} alt="MG" />
          </a>
          <p>Studio digitale indipendente di Mattia Giuliani.</p>
          <a href="#inizio">
            Torna su <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </div>
  )
}
