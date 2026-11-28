# MG — Rifinitura della hero e verifica preview

## Punto di partenza

Preview richiesta: `mattiagiuliani-portfolio-1xkusmqqb-mattiagiulianis-projects.vercel.app`.
Vercel conferma commit `042ced11801e8ec8458ff301abd42caddcd75c5e`; branch locale e remoto `feat/mg-studio-site` coincidevano con questo commit. Worktree MG pulita prima degli interventi. Il file non tracciato `portfolio.code-workspace` nella worktree main è stato preservato.

## Modifica mirata

- Titolo e proposta conservati integralmente. Logo MG, immagine e colori invariati.
- Su mobile la nota introduttiva compare dopo le azioni; ridotti padding iniziale e distanza dalla CTA. Prima schermata più orientata all'offerta e al contatto, senza nascondere testi.
- Ingresso del logo: 550 ms, traslazione di 5 px e opacità. Nessuna animazione con `prefers-reduced-motion: reduce`.
- Quantum resta l'unico caso, identificato come personale. Nessuna demo di ristorante o scheda vuota introdotta. Quando sarà fornita una demo funzionante, verificarla e inserirla come primo caso, mostrando cambio dell'allestimento sala e riepilogo per il ristoratore.

## Prove realmente eseguite

Build Next di produzione e lint. Suite Chromium con sei viewport: desktop 1440×1000, tablet 768×1024, landscape 844×390, mobile 390×844, 375×667 e 320×568. Si tratta di emulazione browser, non telefoni fisici.

La suite misura offerta e CTA interamente dentro la prima schermata mobile, con 32 px di margine sotto la CTA e senza scroll iniziale. Controlla caricamento e ingresso del logo, reduced motion, overflow e reflow, immagini, menu via tastiera/Escape, ancore, metadati, 404 del blog e assenza di blog/junior/demo escluse. Screenshot prima schermata salvati in `tests/e2e/artifacts/studio-results/`; ispezionati desktop e 320×568.

API del browser bloccata nei test e server configurato con API irraggiungibile. Offerta, caso e contatti restano disponibili e non effettuano richieste API.

Attivazione reale da tastiera dei link mailto e tel osservata nel browser tramite listener che impedisce il lancio di applicazioni esterne. Verificate destinazioni corrette; nessuna email inviata, nessuna chiamata e nessuna verifica della consegna o dell'app di posta del dispositivo.

Demo Quantum aperta con Chromium: HTTP 200, titolo `mern-quantum` e contenuto dell'app presente, nessuna pagina di errore deployment. Demo e repository GitHub rispondono HTTP 200. Non è stato ripetuto il collaudo funzionale dell'intero simulatore.

## Protezioni e link cliente

Preview di partenza visitata con nuovo contesto Chromium senza cookie/storage/autenticazione: reindirizzamento a `vercel.com/login`, titolo `Login – Vercel`. Nessun uso di `web_fetch_vercel_url`, bypass token o collegamenti autenticati per questa prova: tali strumenti non dimostrerebbero l'accesso anonimo e possono generare link temporanei.

Per un link cliente, il proprietario può aprire in Vercel il progetto → Deployments → deployment di anteprima → Share → Anyone with the link, quindi copiare lo Shareable Link. È una concessione di accesso al deployment e resta una scelta del proprietario. Non è stata eseguita né sono state cambiate le protezioni generali.

Fonte ufficiale: https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links

Commit e push sul solo branch di lavoro; preview separata. Merge, produzione e modifiche alle protezioni rimangono in attesa della decisione del proprietario.
