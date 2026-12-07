export type SubjectStatus = 'live' | 'coming-soon';
export type StatusFilter = 'all' | SubjectStatus;

export interface Subject {
  id: string;
  code: string;
  title: string;
  area: string;
  status: SubjectStatus;
  summary: string;
  highlights: readonly string[];
  appUrl?: string;
  repoUrl?: string;
}

export interface ExternalResource {
  id: string;
  title: string;
  badge: string;
  description: string;
  url: string;
  cta: string;
}

export const HUB_URL = 'https://am3b4.github.io/AllenamentoInformatica/';
export const HUB_REPO_URL = 'https://github.com/Am3b4/AllenamentoInformatica';
export const GITHUB_PROFILE_URL = 'https://github.com/Am3b4';

export const SUBJECTS: readonly Subject[] = [
  {
    id: 'algo1',
    code: 'ALGO1',
    title: 'Algoritmi 1',
    area: 'Algoritmi',
    status: 'live',
    summary:
      'Preparazione allo sbarramento: 17 lezioni, simulazione cronometrata da 30 domande, esercizi scritti (Parte 2), ripasso errori e formulario rapido.',
    highlights: ['Simulazione 30q', 'Teoria L01–L16', 'Esercizi scritti', 'Formulario'],
    appUrl: 'https://am3b4.github.io/Algoritmi1_Sbarramento_Allenamento/',
    repoUrl: 'https://github.com/Am3b4/Algoritmi1_Sbarramento_Allenamento',
  },
  {
    id: 'architettura',
    code: 'M–Z',
    title: 'Architettura degli Elaboratori',
    area: 'Architettura',
    status: 'live',
    summary:
      'Canale M–Z: esercizi generati su numeri binari e IEEE 754, algebra di Boole, mappe di Karnaugh, circuiti, automi FSM, laboratorio interattivo e simulazioni.',
    highlights: ['Generatori', 'Simulazione', 'Laboratorio', 'Guide E1–E6'],
    appUrl: 'https://am3b4.github.io/Architettura_Allenamento_M-Z/',
    repoUrl: 'https://github.com/Am3b4/Architettura_Allenamento_M-Z',
  },
  {
    id: 'sistemi',
    code: 'SO',
    title: 'Sistemi Operativi',
    area: 'Sistemi',
    status: 'live',
    summary:
      'Preparazione allo scritto: 48 domande in 30 minuti (+2 / 0 / −1), esercizi su scheduling, memoria virtuale, concorrenza e file system, ripasso Leitner e guide «da zero».',
    highlights: ['Simulazione 48q', 'Ripasso Leitner', 'Guide «da zero»', 'Statistiche'],
    appUrl: 'https://am3b4.github.io/SistemiOperativi_Allenamento/',
    repoUrl: 'https://github.com/Am3b4/SistemiOperativi_Allenamento',
  },
  {
    id: 'algo2',
    code: 'ALGO2',
    title: 'Algoritmi 2',
    area: 'Algoritmi',
    status: 'coming-soon',
    summary:
      'In preparazione: grafi, programmazione dinamica, algoritmi greedy, flusso massimo e classi di complessità.',
    highlights: ['In preparazione'],
  },
];

export const EXTERNAL_RESOURCES: readonly ExternalResource[] = [
  {
    id: 'risorse-universita',
    title: 'Risorse Università',
    badge: 'Sito di un amico',
    description:
      'Raccolta curata da un amico/collega con appunti, dispense, link utili e materiale di studio sulle materie del corso.',
    url: 'https://sites.google.com/view/risorse-universita/home',
    cta: 'Apri Risorse Università',
  },
];

export function filterSubjects(
  subjects: readonly Subject[],
  query: string,
  status: StatusFilter,
): Subject[] {
  const q = query.trim().toLowerCase();
  return subjects.filter((s) => {
    if (status !== 'all' && s.status !== status) return false;
    if (!q) return true;
    const haystack = [s.code, s.title, s.area, s.summary, ...s.highlights].join(' ').toLowerCase();
    return haystack.includes(q);
  });
}
