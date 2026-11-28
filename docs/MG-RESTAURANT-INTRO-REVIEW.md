# Ristorante e apertura MG — revisione

## Base e branch

Base: commit `50b0c25`, verificato sul dominio pubblico e nella worktree Next.js. Branch dedicato `feat/mg-restaurant-intro`. Il file locale non tracciato `portfolio.code-workspace` nella worktree main non è stato toccato. Nessun cambio a database, backend, protezioni Vercel o dominio di produzione.

## Lume di Corte

URL verificato in un contesto Chromium anonimo: https://mg-lume-di-corte.onrender.com/ (HTTP 200, nessun login sulla home o sul configuratore).

Provati il passaggio alla configurazione, entrambi gli allestimenti, il riepilogo e il pulsante pubblico `Anteprima per il ristoratore`. L'area riservata richiede login: non si promette un pannello amministrativo pubblico. La CTA del portfolio apre la home pubblica in una nuova scheda. Non sono state inviate prenotazioni reali. L'ispezione dell'invio dimostrativo ha bloccato le richieste non GET/HEAD e usato solo un contesto browser temporaneo, senza dati personali.

Le due immagini sono copie dei file effettivamente serviti dalla demo: `/assets/tavolata.png` e `/assets/separati.png`. Sono immagini illustrative del concept, non fotografie certificate di un locale cliente. La dicitura sul sito lo chiarisce. I file sono ospitati insieme al portfolio, elaborati da Next Image e caricati in modo lazy; nessuna dipendenza dal server della demo per renderizzare la home MG.

Progetti è la prima sezione dopo la hero. Il concept ristorante ha un blocco editoriale autonomo con immagine ampia, selettore dei due allestimenti azionato dall'utente, titolo e CTA. MERN Quantum rimane più sotto come progetto tecnico personale. Nessun blog, ruolo junior o Tende & Design introdotto.

## Intro: confronto e scelta

Sono state renderizzate due varianti a 390×844 in Chromium mobile emulato (nessun telefono fisico disponibile):

- A sobria: scala da 0.82 a 1.12.
- B marcata: scala da 0.68 a 1.24.

Confrontati i fotogrammi intermedi reali delle animazioni. Scelta A: mantiene il logo più stabile e leggibile, con minore escursione visiva. Durata di animazione 800 ms, curva `cubic-bezier(.22,1,.36,1)`, arresto al 64%, dissolvenza del velo negli ultimi istanti. Il marchio del menu rimane fermo e visibile quando si rivela la hero. Nessuna emulazione o riproduzione di asset Apple: il riferimento riguarda solo ritmo e pulizia.

L'asset MG è lo stesso WebP originale del repository, senza alterazioni. Solo l'intro ne incorpora i byte nel documento statico per evitare richieste di rete al momento dell'apertura. L'attesa dei font locali è limitata a 80 ms, non si attendono le foto dei progetti. L'intro parte dopo la decodifica del logo e un frame di layout pronto; una salvaguardia CSS rivela comunque la home entro 900 ms se la hydration non arriva. Uno script tardivo non ripristina il velo dopo la salvaguardia.

Il marcatore è legato al documento, non a localStorage/sessionStorage: refresh e nuove aperture riproducono l'intro; ancore e ritorni client-side nella stessa pagina non la ripetono. Nessun overflow/body lock; il velo ignora gli eventi del puntatore e si chiude con scroll, touchmove, Tab o Escape. Con reduced motion è escluso già via CSS; senza JavaScript la pagina statica è subito utilizzabile.

## Verifiche

Build Next.js di produzione, lint e test esistenti. Suite estesa per ordine dei progetti, cambio sala via tastiera, URL della demo, apertura effettiva della nuova scheda senza login, intro da 800 ms, refresh, ancore senza replay, reduced motion, scroll non bloccato, assenza di JavaScript e fallimento di hydration. Sono conservati i controlli su API indisponibile, contatti, CTA nella prima schermata mobile e vecchie URL blog.

Screenshot di confronto e revisione in `tests/e2e/artifacts/` (non versionati). Preview richiesta per review; merge e promozione in produzione attendono approvazione.
