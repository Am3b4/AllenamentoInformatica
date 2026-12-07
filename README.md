# Allenamento Informatica — Portale delle materie

Hub statico (PWA offline) che raccoglie tutte le app di allenamento agli scritti universitari di Informatica, con accesso rapido ai repository GitHub e a risorse esterne consigliate.

## Comandi locali

- `npm install` — installa le dipendenze (inclusi i font self-hosted Inter, JetBrains Mono e Atkinson Hyperlegible).
- `npm run dev` — avvia il server di sviluppo locale.
- `npm test` — esegue i test del catalogo e la verifica automatica del contrasto WCAG AA/AAA.
- `npm run lint` — verifica ESLint e formattazione Prettier.
- `npm run build` — compila in `dist/` e genera il Service Worker offline `dist/sw.js`.
- `npm run check:size` — verifica che il bundle iniziale resti sotto i 300 KB gzip e senza risorse esterne.

## Aggiungere una nuova materia

Aggiungi una voce all'array `SUBJECTS` in `src/data/catalog.ts` (con `status: 'live'` o `'coming-soon'`, `appUrl` GitHub Pages e `repoUrl` GitHub). La griglia e i filtri si aggiornano automaticamente.

## Pubblicazione su GitHub Pages

1. Inizializza il repository Git e collegalo a `https://github.com/Am3b4/AllenamentoInformatica.git`.
2. Su GitHub, abilita **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Ad ogni `push` su `main`, il workflow `.github/workflows/deploy.yml` pubblica il sito su `https://am3b4.github.io/AllenamentoInformatica/`.
