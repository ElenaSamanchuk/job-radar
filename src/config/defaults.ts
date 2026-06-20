import type { JobFilters, SkillTag } from '../types';
import { DEFAULT_SKILL_TAGS, SKILL_OPTIONS } from './skills';

export { SKILL_OPTIONS, SKILL_TIER_LABELS, skillsByTier, getSkillOption } from './skills';

export const DEFAULT_FILTERS: JobFilters = {
  query: 'remote web tilda landing funnel no-code',
  skills: DEFAULT_SKILL_TAGS,
  workFormat: 'remote',
  employmentType: 'any',
  experience: 'any',
  minSalary: 1000,
  salaryCurrency: 'USD',
  salaryPeriod: 'month',
  location: 'Belarus',
  belarusFriendly: true,
  worldwideRemote: true,
  onlyWithSalary: true,
  platforms: [],
  languages: ['ru', 'en'],
};

export function buildSearchQuery(filters: JobFilters): string {
  const skillKeywords = filters.skills.flatMap(
    (skill: SkillTag) => SKILL_OPTIONS.find((o) => o.id === skill)?.keywords.slice(0, 2) ?? [],
  );
  const parts = [filters.query, ...skillKeywords].filter(Boolean);
  return [...new Set(parts)].join(' ');
}

export function loadSavedFilters(): JobFilters {
  const validSkillIds = new Set(SKILL_OPTIONS.map((s) => s.id));

  try {
    const raw = localStorage.getItem('job-radar-filters');
    if (raw) {
      const parsed = JSON.parse(raw) as JobFilters;
      const skills = (parsed.skills ?? DEFAULT_SKILL_TAGS).filter((id) => validSkillIds.has(id));
      return {
        ...DEFAULT_FILTERS,
        ...parsed,
        skills: skills.length > 0 ? skills : DEFAULT_SKILL_TAGS,
      };
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_FILTERS;
}

export function saveFilters(filters: JobFilters): void {
  localStorage.setItem('job-radar-filters', JSON.stringify(filters));
}
