import { describe, expect, it } from 'vitest';
import {
  EXTERNAL_RESOURCES,
  filterSubjects,
  GITHUB_PROFILE_URL,
  HUB_REPO_URL,
  HUB_URL,
  SUBJECTS,
} from './catalog';

describe('catalogo materie e risorse', () => {
  it('ogni materia ha id e codice univoci, e quelle live hanno appUrl e repoUrl validi', () => {
    const ids = new Set(SUBJECTS.map((s) => s.id));
    expect(ids.size).toBe(SUBJECTS.length);
    for (const s of SUBJECTS) {
      expect(s.code.trim().length).toBeGreaterThan(0);
      expect(s.title.trim().length).toBeGreaterThan(0);
      if (s.status === 'live') {
        expect(s.appUrl, `${s.id} appUrl`).toMatch(/^https:\/\/am3b4\.github\.io\/.+\/$/);
        expect(s.repoUrl, `${s.id} repoUrl`).toMatch(/^https:\/\/github\.com\/Am3b4\/.+$/);
      }
    }
    expect(HUB_URL).toMatch(/^https:\/\/am3b4\.github\.io\/AllenamentoInformatica\/$/);
    expect(HUB_REPO_URL).toMatch(/^https:\/\/github\.com\/Am3b4\/AllenamentoInformatica$/);
    expect(GITHUB_PROFILE_URL).toBe('https://github.com/Am3b4');
  });

  it('risorse esterne hanno URL https validi e includono Risorse Università', () => {
    expect(EXTERNAL_RESOURCES.length).toBeGreaterThanOrEqual(1);
    for (const r of EXTERNAL_RESOURCES) {
      expect(r.url).toMatch(/^https:\/\//);
      expect(r.title.trim().length).toBeGreaterThan(0);
    }
    expect(
      EXTERNAL_RESOURCES.some((r) => r.url.includes('sites.google.com/view/risorse-universita')),
    ).toBe(true);
  });

  it('filterSubjects filtra per stato e testo libero', () => {
    expect(filterSubjects(SUBJECTS, '', 'all')).toHaveLength(SUBJECTS.length);
    expect(filterSubjects(SUBJECTS, '', 'live').every((s) => s.status === 'live')).toBe(true);
    expect(filterSubjects(SUBJECTS, '', 'coming-soon').map((s) => s.id)).toEqual(['algo2']);
    expect(filterSubjects(SUBJECTS, 'karnaugh', 'all').map((s) => s.id)).toEqual(['architettura']);
    expect(filterSubjects(SUBJECTS, 'leitner', 'live').map((s) => s.id)).toEqual(['sistemi']);
    expect(filterSubjects(SUBJECTS, 'leitner', 'coming-soon')).toHaveLength(0);
  });
});
