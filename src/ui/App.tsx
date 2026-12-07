import { useMemo, useState } from 'preact/hooks';
import {
  EXTERNAL_RESOURCES,
  filterSubjects,
  GITHUB_PROFILE_URL,
  HUB_REPO_URL,
  SUBJECTS,
  type StatusFilter,
} from '../data/catalog';
import { A11yDialog } from './components/A11yDialog';
import { usePwaStatus } from './pwa';
import { useTheme, type ThemePref } from './theme';

const THEME_NEXT: Record<ThemePref, ThemePref> = {
  system: 'light',
  light: 'sepia',
  sepia: 'dark',
  dark: 'system',
};

const THEME_LABEL: Record<ThemePref, string> = {
  system: 'Tema: Sistema',
  light: 'Tema: Chiaro',
  sepia: 'Tema: Carta',
  dark: 'Tema: Scuro',
};

const THEME_SHORT: Record<ThemePref, string> = {
  system: 'Sistema',
  light: 'Chiaro',
  sepia: 'Carta',
  dark: 'Scuro',
};

function ThemeIcon({ theme }: { theme: ThemePref }) {
  const common = {
    class: 'theme-icon',
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': 2,
    'stroke-linecap': 'round' as const,
    'stroke-linejoin': 'round' as const,
    'aria-hidden': true,
  };
  if (theme === 'light') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    );
  }
  if (theme === 'sepia') {
    return (
      <svg {...common}>
        <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H10a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4.5A2.5 2.5 0 0 0 2 19.5Z" />
        <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H14a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5.5a2.5 2.5 0 0 1 2.5 2.5Z" />
      </svg>
    );
  }
  if (theme === 'dark') {
    return (
      <svg {...common}>
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      class="star-icon"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      class="ext-icon"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

export function App() {
  const [theme, setTheme] = useTheme();
  const pwa = usePwaStatus();
  const [a11yOpen, setA11yOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const liveSubjects = useMemo(() => SUBJECTS.filter((s) => s.status === 'live'), []);
  const soonCount = SUBJECTS.length - liveSubjects.length;
  const visibleSubjects = useMemo(
    () => filterSubjects(SUBJECTS, query, statusFilter),
    [query, statusFilter],
  );

  const filterOptions: { id: StatusFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Tutte', count: SUBJECTS.length },
    { id: 'live', label: 'Disponibili', count: liveSubjects.length },
    { id: 'coming-soon', label: 'In arrivo', count: soonCount },
  ];

  return (
    <>
      <button
        type="button"
        class="skip-link"
        onClick={() => document.getElementById('main')?.focus()}
      >
        Vai al contenuto
      </button>

      <header class="site-header">
        <a class="brand" href="#main">
          Allenamento Informatica <span class="brand-mz">INF</span>
        </a>
        <div class="header-actions">
          <button
            type="button"
            class="theme-btn"
            aria-haspopup="dialog"
            onClick={() => setA11yOpen(true)}
            title="Dimensione testo, alto contrasto e lettura facilitata"
          >
            Accessibilità
          </button>
          <button
            type="button"
            class="theme-btn theme-cycle-btn"
            aria-label={`${THEME_LABEL[theme]} (clicca per cambiare)`}
            title={THEME_LABEL[theme]}
            onClick={() => setTheme(THEME_NEXT[theme])}
          >
            <ThemeIcon theme={theme} />
            <span>{THEME_SHORT[theme]}</span>
          </button>
        </div>
      </header>

      <A11yDialog open={a11yOpen} onClose={() => setA11yOpen(false)} />

      {pwa.updateAvailable && (
        <div class="notice pwa-banner" role="status">
          <span>È disponibile una nuova versione del portale.</span>
          <button type="button" class="btn small" onClick={pwa.applyUpdate}>
            Aggiorna
          </button>
        </div>
      )}

      <main id="main" tabIndex={-1}>
        <section class="hub-hero" aria-labelledby="hub-title">
          <h1 id="hub-title">Allenamento Informatica</h1>
          <p class="lead">
            Portale unico per le app gratuite e offline di preparazione agli esami scritti:
            simulazioni cronometrate, esercizi generati, schede di teoria e ripasso spaziato.
          </p>
          <div class="hub-stats">
            <span class="badge">{liveSubjects.length} materie disponibili</span>
            <span class="badge">100% offline (PWA)</span>
            <span class="badge">Open-source · zero tracking</span>
          </div>
        </section>

        <section aria-labelledby="subjects-heading">
          <h2 id="subjects-heading">Materie disponibili</h2>
          <div class="hub-controls">
            <label class="visually-hidden" for="subject-search">
              Cerca materia o argomento
            </label>
            <input
              id="subject-search"
              type="search"
              placeholder="Cerca materia o argomento…"
              value={query}
              onInput={(e) => setQuery(e.currentTarget.value)}
            />
            <div class="filter-pills" role="group" aria-label="Filtra per stato">
              {filterOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  class="filter-pill"
                  aria-pressed={statusFilter === opt.id}
                  onClick={() => setStatusFilter(opt.id)}
                >
                  {opt.label} ({opt.count})
                </button>
              ))}
            </div>
          </div>

          {visibleSubjects.length === 0 ? (
            <div class="hub-empty">
              <p class="muted">Nessuna materia corrisponde alla ricerca corrente.</p>
              <button
                type="button"
                class="btn small"
                onClick={() => {
                  setQuery('');
                  setStatusFilter('all');
                }}
              >
                Azzera filtri
              </button>
            </div>
          ) : (
            <ul class="subject-grid">
              {visibleSubjects.map((s) => {
                const live = s.status === 'live';
                return (
                  <li key={s.id}>
                    <article class={`subject-card${live ? '' : ' is-soon'}`}>
                      <div class="subject-top">
                        <span class="subject-code">{s.code}</span>
                        <span class={`subject-status ${live ? 'is-live' : 'is-soon'}`}>
                          {live ? 'Disponibile' : 'In arrivo'}
                        </span>
                      </div>
                      <div class="subject-title-row">
                        <h3>{s.title}</h3>
                        <span class="subject-area">{s.area}</span>
                      </div>
                      <p class="subject-summary">{s.summary}</p>
                      <ul class="subject-tags" aria-label="Caratteristiche">
                        {s.highlights.map((tag) => (
                          <li key={tag} class="badge">
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <div class="subject-actions">
                        {live && s.appUrl ? (
                          <>
                            <a class="btn primary" href={s.appUrl}>
                              Apri allenamento →
                            </a>
                            {s.repoUrl && (
                              <a
                                class="btn"
                                href={s.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Metti una stella su GitHub a ${s.title}`}
                              >
                                <StarIcon />
                                <span>Stella su GitHub</span>
                              </a>
                            )}
                          </>
                        ) : (
                          <span class="muted small">In preparazione — arriverà presto</span>
                        )}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section class="hub-section" aria-labelledby="resources-heading">
          <h2 id="resources-heading">Risorse esterne consigliate</h2>
          <ul class="resource-list">
            {EXTERNAL_RESOURCES.map((r) => (
              <li key={r.id}>
                <article class="resource-card">
                  <div class="resource-meta">
                    <div class="resource-title-row">
                      <h3>{r.title}</h3>
                      <span class="badge">{r.badge}</span>
                    </div>
                    <p class="resource-desc">{r.description}</p>
                  </div>
                  <a class="btn" href={r.url} target="_blank" rel="noopener noreferrer">
                    <span>{r.cta}</span>
                    <ExternalIcon />
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section class="hub-section" aria-labelledby="star-heading">
          <div class="star-banner">
            <div class="star-banner-head">
              <StarIcon />
              <h2 id="star-heading" style={{ margin: 0 }}>
                Supporta il progetto con una stella su GitHub
              </h2>
            </div>
            <p class="star-copy">
              Tutte le app sono gratuite, open-source e pensate per funzionare anche offline senza
              pubblicità né raccolta dati. Se ti sono utili per preparare gli esami, lasciare una{' '}
              <strong>★ Stella su GitHub</strong> ai repository aiuta tantissimo a far crescere il
              progetto e incoraggia l’aggiunta delle prossime materie.
            </p>
            <div class="star-links">
              <a
                class="btn small primary"
                href={HUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <StarIcon />
                <span>Stella al Portale</span>
              </a>
              {liveSubjects.map((s) =>
                s.repoUrl ? (
                  <a
                    key={s.id}
                    class="btn small"
                    href={s.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <StarIcon />
                    <span>{s.title}</span>
                  </a>
                ) : null,
              )}
              <a
                class="btn small"
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Profilo GitHub</span>
                <ExternalIcon />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer class="site-footer">
        Progetto di studio open-source e non ufficiale. Nessun dato lascia il tuo browser.
        {pwa.offlineReady ? ' · Pronto offline' : ''}
        {' · '}
        <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
          GitHub · Am3b4
        </a>
      </footer>
    </>
  );
}
