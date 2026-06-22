import type { JobFilters, SkillTag } from '../types';
import { SKILL_OPTIONS } from './skills';

export { SKILL_OPTIONS, SKILL_TIER_LABELS, skillsByTier, getSkillOption } from './skills';

/** Стартовое состояние — пустой поиск, пользователь сам выбирает навыки */
export const INITIAL_FILTERS: JobFilters = {
  query: '',
  skills: [],
  workFormat: 'remote',
  employmentType: 'any',
  experience: 'any',
  minSalary: 1000,
  salaryCurrency: 'USD',
  salaryPeriod: 'month',
  location: '',
  belarusFriendly: true,
  worldwideRemote: true,
  onlyWithSalary: false,
  platforms: [],
  languages: ['ru', 'en'],
};

/** @deprecated используйте INITIAL_FILTERS */
export const DEFAULT_FILTERS = INITIAL_FILTERS;

const STORAGE_KEY = 'job-radar-filters';

export function buildSearchQuery(filters: JobFilters): string {
  const skillKeywords = filters.skills.flatMap(
    (skill: SkillTag) => SKILL_OPTIONS.find((o) => o.id === skill)?.keywords.slice(0, 1) ?? [],
  );
  const parts = [filters.query, ...skillKeywords].filter(Boolean);
  const unique = [...new Set(parts.map((p) => p.trim()).filter(Boolean))];
  if (unique.length === 0) return 'remote';
  // На hh и др. — OR: достаточно частичного совпадения с любым термином
  return unique.slice(0, 6).join(' OR ');
}

function normalizeSavedFilters(parsed: JobFilters): JobFilters {
  const validSkillIds = new Set(SKILL_OPTIONS.map((s) => s.id));
  const skills = (parsed.skills ?? []).filter((id) => validSkillIds.has(id));

  return {
    ...INITIAL_FILTERS,
    ...parsed,
    query: typeof parsed.query === 'string' ? parsed.query : '',
    skills,
    location: typeof parsed.location === 'string' ? parsed.location : '',
  };
}

export function loadSavedFilters(): JobFilters | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return normalizeSavedFilters(JSON.parse(raw) as JobFilters);
  } catch {
    return null;
  }
}

export function getInitialFilters(): JobFilters {
  return loadSavedFilters() ?? INITIAL_FILTERS;
}

export function saveFilters(filters: JobFilters): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
}

export function clearSavedFilters(): void {
  localStorage.removeItem(STORAGE_KEY);
}
