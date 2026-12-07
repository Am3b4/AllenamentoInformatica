# Allenamento Informatica

[![Build & Deploy](https://github.com/Am3b4/AllenamentoInformatica/actions/workflows/deploy.yml/badge.svg)](https://github.com/Am3b4/AllenamentoInformatica/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/Licenza-MIT-2b4ec4.svg)](./LICENSE)

Portale web statico (SPA / PWA offline) che raccoglie in un unico punto tutte le applicazioni di allenamento agli esami scritti di **Informatica**, con accesso diretto alle singole web app, ai relativi repository GitHub e a risorse esterne consigliate.

> **Nota**: progetto di studio **non ufficiale**, fatto da studenti e non collegato ai corsi né ai docenti. Tutte le applicazioni sono gratuite, open-source e funzionano offline; nessun dato lascia il browser dell'utente.

👉 **Apri il portale online:** [https://am3b4.github.io/AllenamentoInformatica/](https://am3b4.github.io/AllenamentoInformatica/)

---

## Materie incluse

| Materia                                  | Sigla   | Stato       | App online                                                                      | Repository                                                                                              |
| ---------------------------------------- | ------- | ----------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **Algoritmi 1**                          | `ALGO1` | Disponibile | [Apri allenamento](https://am3b4.github.io/Algoritmi1_Sbarramento_Allenamento/) | [Am3b4/Algoritmi1_Sbarramento_Allenamento](https://github.com/Am3b4/Algoritmi1_Sbarramento_Allenamento) |
| **Architettura degli Elaboratori (M–Z)** | `M–Z`   | Disponibile | [Apri allenamento](https://am3b4.github.io/Architettura_Allenamento_M-Z/)       | [Am3b4/Architettura_Allenamento_M-Z](https://github.com/Am3b4/Architettura_Allenamento_M-Z)             |
| **Sistemi Operativi**                    | `SO`    | Disponibile | [Apri allenamento](https://am3b4.github.io/SistemiOperativi_Allenamento/)       | [Am3b4/SistemiOperativi_Allenamento](https://github.com/Am3b4/SistemiOperativi_Allenamento)             |
| **Algoritmi 2**                          | `ALGO2` | In arrivo   | —                                                                               | —                                                                                                       |

---

## Funzionalità principali

### 1. Catalogo materie, ricerca e filtri rapidi

- **Schede compatte per materia**: sigla, stato (`Disponibile` / `In arrivo`), descrizione del formato d'esame, tag delle funzionalità principali e doppia azione (**Apri allenamento →** e **★ Stella su GitHub**).
- **Ricerca istantanea e filtri di stato**: filtra per titolo, sigla, area o argomento e passa tra `Tutte`, `Disponibili` e `In arrivo` (struttura pensata per crescere man mano che vengono aggiunte nuove materie).
- **Navigazione bidirezionale**: ogni singola app include il collegamento `← Tutte le materie` in Home e nel footer per tornare rapidamente al portale.

### 2. Risorse esterne e supporto su GitHub

- **Risorse consigliate**: sezione dedicata a **[Risorse Università](https://sites.google.com/view/risorse-universita/home)**, raccolta esterna curata da un amico/collega con appunti, dispense e materiale di studio sulle materie del corso.
- **Supporto al progetto (★ su GitHub)**: banner dedicato con link rapidi per lasciare una stella ai repository delle singole materie, al portale e al profilo [GitHub · Am3b4](https://github.com/Am3b4).

### 3. PWA Offline, Temi e Accessibilità avanzata

- **PWA 100% offline**: Service Worker generato al build su `/AllenamentoInformatica/` con font **self-hosted** (`Inter Variable`, `JetBrains Mono Variable` e `Atkinson Hyperlegible`, solo sottoinsiemi `latin` e `latin-ext`, zero richieste esterne).
- **Design system unificato**: palette _Academic Slate & Deep Cobalt_ con 4 modalità (**Sistema / Chiaro / Carta / Scuro**) e `<meta name="theme-color">` sincronizzato dinamicamente.
- **Pannello Accessibilità**: scala testo (`100% / 112% / 125%`), **Alto contrasto WCAG AAA ≥ 7:1** su tutti i temi, **Lettura facilitata (DSA)** con font `Atkinson Hyperlegible`, toggle **Riduci animazioni** (`data-motion="reduce"`), rispetto automatico di `prefers-contrast: more`, `forced-colors` e `prefers-reduced-motion`, più stampa PDF pulita nero su bianco (`@media print`).

---

## Architettura del progetto

Tutto il catalogo delle materie e delle risorse è centralizzato in un unico modulo TypeScript (`src/data/catalog.ts`): aggiungere una nuova materia richiede soltanto l'aggiunta di un oggetto all'array `SUBJECTS`.

```text
AllenamentoInformatica/
├── .github/workflows/
│   └── deploy.yml              # CI (lint, test, build, bundle size) + deploy GitHub Pages
├── public/
│   ├── favicon.svg             # Icona SVG del portale
│   ├── icon-maskable.svg       # Icona maskable PWA
│   └── manifest.webmanifest    # Manifest PWA
├── src/
│   ├── data/
│   │   ├── catalog.ts          # Catalogo materie (SUBJECTS), risorse esterne e filtro puro
│   │   └── catalog.test.ts     # Test di integrità URL e logica di filtro
│   ├── ui/
│   │   ├── components/
│   │   │   └── A11yDialog.tsx  # Pannello laterale Accessibilità (<dialog>)
│   │   ├── App.tsx             # Interfaccia del portale (hero, filtri, griglia, risorse, ★)
│   │   ├── a11y.ts             # Preferenze accessibilità (hub-a11y)
│   │   ├── theme.ts            # Gestione 4 temi e crossfade (hub-theme)
│   │   ├── pwa.ts              # Registrazione Service Worker e avviso aggiornamenti
│   │   ├── fonts.css           # Font self-hosted solo latin / latin-ext
│   │   ├── styles.css          # Token cromatici AA/AAA, tipografia e header
│   │   └── components.css      # Componenti del portale, drawer e stampa PDF
│   └── main.tsx                # Entry point Preact
├── scripts/                    # Plugin SW offline, verifica bundle size e test contrasto WCAG
└── LICENSE                     # Licenza MIT
```

Il peso del **bundle iniziale resta intorno a ~15.8 KB gzip** (limite CI: `300 KB`).

---

## Sviluppo locale e comandi

Requisiti: **Node.js 20+** e **npm**.

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo (base /AllenamentoInformatica/)
npm run dev

# Build di produzione (tsc --noEmit + vite build + generazione dist/sw.js)
npm run build

# Anteprima locale della build di produzione (utile per testare il Service Worker offline)
npm run preview
```

### Controlli di qualità

| Comando              | Descrizione                                                                               |
| -------------------- | ----------------------------------------------------------------------------------------- |
| `npm test`           | Esegue la suite Vitest (integrità del catalogo, logica di filtro e contrasto WCAG AA/AAA) |
| `npm run lint`       | Controllo statico ESLint + verifica formattazione Prettier                                |
| `npm run format`     | Formatta automaticamente i file con Prettier (line ending `LF`)                           |
| `npm run check:size` | Verifica peso del bundle iniziale (`< 300 KB` gzip) e assenza di risorse esterne          |

---

## Sicurezza, Privacy e Licenza

- **Zero telemetria e zero richieste di rete esterne**: tutte le preferenze visive (`hub-theme`, `hub-a11y`) restano esclusivamente nel `localStorage` del browser, protette da una `Content-Security-Policy` restrittiva (`font-src 'self'`, `default-src 'self'`).
- **Licenza**: codice sorgente distribuito sotto [Licenza MIT](./LICENSE).
