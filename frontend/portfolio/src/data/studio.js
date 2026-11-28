// Public contact details already present on main in src/sections/Contact.jsx.
// Browser checks validate links, not mailbox delivery or phone ownership.
export const studio = {
  email: 'mattiaggt02@gmail.com',
  phone: '+39 353 207 5125',
  linkedin: 'https://www.linkedin.com/in/mattia-giuliani-dev/',
  description:
    'MG è lo studio digitale indipendente di Mattia Giuliani. Progetto e sviluppo siti web per piccole e medie imprese: siti aziendali, cataloghi digitali e percorsi di richiesta preventivo.',
}

// Add commercial cases only after checking work, links and permission to publish.
// Evidence: https://github.com/mattiagiuliani/mern-quantum (README + screenshot).
export const selectedWork = [
  {
    id: 'mern-quantum',
    title: 'MERN Quantum',
    category: 'Progetto tecnico personale',
    summary: 'Rendere esplorabile qualcosa di complesso.',
    description:
      'Un simulatore di circuiti quantistici nel browser: costruire un circuito, eseguirlo e leggere il risultato nello stesso ambiente.',
    image: '/images/projects/mern-quantum.png',
    imageAlt:
      'Interfaccia reale di MERN Quantum con griglia dei circuiti e pannelli di simulazione',
    problem:
      'Come aiutare chi sta imparando a collegare una sequenza di operazioni al suo risultato?',
    design:
      'Una griglia per comporre il circuito e una modalità passo per passo rendono visibili le operazioni e lo stato dei qubit.',
    technical:
      'React per l’interfaccia, API Node.js ed Express, MongoDB per salvare i circuiti. Autenticazione con cookie HttpOnly e test dei flussi applicativi.',
    liveUrl: 'https://mern-quantum-frontend.vercel.app',
    sourceUrl: 'https://github.com/mattiagiuliani/mern-quantum',
  },
]
