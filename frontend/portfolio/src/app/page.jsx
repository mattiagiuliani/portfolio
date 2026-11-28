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
                  {studio.email}
                  <span aria-hidden="true">↗</span>
                </a>
                <p>Preferisci una chiamata?</p>
                <a className="mg-phone" href={studio.phoneHref}>
                  {studio.phone}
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
