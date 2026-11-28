# MG — Revisione del sito dello studio

## Base e isolamento

- Base: `origin/feat/next-isr-publishing`, commit `9593fd4`.
- `main` al momento della revisione: `d3a722f`, applicazione Vite.
- Working tree originale pulita; nessuna modifica locale da sovrascrivere.
- Branch dedicato: `feat/mg-studio-site`, worktree separata `../mg-studio-site`.
- Next.js, amministrazione, asset MG, test backend e infrastruttura provengono dalla base più completa. Non è un merge in main e non è una pubblicazione in produzione.

## Scelte

Home italiana, blu notte e bianco, servizi senza prezzi o promesse di tempi/risultati. La proposta, il caso studio, metodo e contatti sono contenuti versionati (`src/data/studio.js` e `src/app/page.jsx`) renderizzati staticamente. Non aspettano Render, neanche durante la build. L'amministrazione e le API restano conservate, ma le modifiche dei contenuti nell'admin NON riscrivono questa home editoriale.

Riutilizzati logo e ritratto del branch. `docs/BRAND.md` documenta che il logo disponibile è una ricostruzione raster del monogramma fornito, non un originale vettoriale. Nessun nuovo logo inventato. MG Universe e relativi asset restano conservati ma non sono importati nella nuova home: zero richieste video iniziali o allo scroll.

Il contatto principale è diretto: `mattiaggt02@gmail.com`, con alternativa telefonica `+39 353 207 5125`. Entrambi sono già presenti nella versione main (`src/sections/Contact.jsx`). Verificati destinazioni `mailto:`/`tel:`, leggibilità e navigazione. Non sono state inviate email o effettuate chiamate: la ricezione effettiva richiede una prova del proprietario. Nessun modulo pubblico; nessuna dipendenza di contatto dall'API.

## Progetti e fonti

È mostrato solo MERN Quantum, esplicitamente personale. Repository pubblico e demo rispondevano HTTP 200 durante la revisione:

- https://github.com/mattiagiuliani/mern-quantum
- https://mern-quantum-frontend.vercel.app
- Screenshot reale: `docs/screenshots/circuit-builder.png` nel repository del progetto, copiato in `public/images/projects/mern-quantum.png`.

Le descrizioni derivano da README, interfaccia e architettura del repository: griglia, simulazione passo per passo, React, Express, MongoDB, cookie HttpOnly, test. Nessun cliente, risultato commerciale o numero inventato. Tende & Design escluso. `CaseStudy` e `selectedWork` sono predisposti per ulteriori casi, da aggiungere solo con prove e autorizzazione alla pubblicazione. Nessuna scheda vuota sul sito.

## Blog, dati e vecchie URL

`/blog` e `/blog/[slug]` restituiscono 404 con messaggio italiano e link volontario alla home. Anche URL annidati sconosciuti sono 404. Non esiste una pagina equivalente: nessun redirect non pertinente. Sitemap solo home, nessun blog nei menu e nel footer. Database, API, editor, immagini, contenuti e componenti blog non eliminati. I precedenti entry point sono conservati come testo in `docs/archive/` per evitare che entrino nel bundle.

Il worker di pubblicazione ISR ereditato dalla base NON gestisce la home statica: non collegarlo alla produzione per questo redesign. Prima di una futura attivazione completa dell'admin, occorre ridefinire quali contenuti siano pubblici e cosa significhi 'pubblicato' per blog/progetti, senza riattivare accidentalmente il blog. Nessuna configurazione Render o database remoto modificata in questa consegna.

## Verifiche riproducibili

Da root, dopo `npm ci`, `npm --prefix frontend/portfolio ci`, `npm --prefix backend ci`, `npx playwright install chromium`:

- `npm run check`: lint frontend/backend/test e 181 test backend.
- `npm run test:e2e`: build di produzione Next e suite MG su desktop, tablet, landscape, 390 px e 320 px (Chromium; mobile emulato, non un dispositivo fisico).
- Suite: home e contatti con API bloccata; nessuna richiesta API/video; immagini; ancore; assenza di blog/CV/junior; overflow; menu con tastiera e Escape; CTA; vecchie URL 404; sitemap; title/description/JSON-LD/Open Graph; reduced motion e reflow fino a 320 px, anche con viewport CSS dimezzato sui formati maggiori.
- Screenshot nei risultati `tests/e2e/artifacts/studio-results/`. Revisione visiva desktop/mobile e correzione della nota servizi e degli a capo su telefono.
- `npm run test:e2e:legacy` conserva la precedente suite ISR/admin; i vecchi scenari di home/cinema descrivono l'esperienza precedente e non sono criteri di accettazione di MG.

Lockfile frontend aggiornato con `npm audit fix` senza force: Next 16.4.6 e aggiornamenti compatibili. L'audit frontend residuo segnala 2 moderate nel toolchain typography/PostCSS; non applicato il downgrade major suggerito. Backend invariato: l'audit ereditato segnala 10 vulnerabilità (incluse 2 critical); richiede intervento separato prima di una nuova pubblicazione backend. Non è stato ridistribuito.

## Prima della produzione

Rivedere home e testi, confermare che i contatti pubblici siano ancora quelli desiderati, aggiungere casi commerciali solo quando pronti. Il passaggio da Vite su main a Next richiederà framework `nextjs`, root `frontend/portfolio` e output automatico: niente `dist` della configurazione Vite. Le impostazioni per l'anteprima sono limitate al deployment di preview. Merge, promozione e sostituzione del dominio produttivo restano in attesa della revisione.
