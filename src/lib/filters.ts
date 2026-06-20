import type { JobFilters, JobListing } from '../types';
import { SKILL_OPTIONS } from '../config/defaults';

const USD_RATES: Record<string, number> = {
  USD: 1,
  EUR: 1.08,
  RUB: 0.011,
  BYN: 0.31,
};

export function normalizeSalaryToUsd(
  amount: number,
  currency?: string,
  period?: string,
): number | null {
  if (!amount || amount <= 0) return null;
  const cur = (currency ?? 'USD').toUpperCase();
  const rate = USD_RATES[cur] ?? 1;
  let monthly = amount * rate;

  if (period === 'year') monthly /= 12;
  if (period === 'hour') monthly *= 160;
  if (period === 'project') monthly = amount * rate;

  return monthly;
}

export function parseSalaryFromText(text: string): {
  min?: number;
  max?: number;
  currency?: string;
  period?: 'month' | 'hour' | 'year';
} {
  const lower = text.toLowerCase();
  let currency = 'USD';
  if (lower.includes('€') || lower.includes('eur')) currency = 'EUR';
  if (lower.includes('₽') || lower.includes('rub')) currency = 'RUB';
  if (lower.includes('byn') || lower.includes('бел')) currency = 'BYN';

  let period: 'month' | 'hour' | 'year' = 'month';
  if (lower.includes('/hr') || lower.includes('hour') || lower.includes('/час')) period = 'hour';
  if (lower.includes('/yr') || lower.includes('year') || lower.includes('annual')) period = 'year';

  const numbers = [...text.matchAll(/\$?\s?([\d][\d\s.,]*\d|\d+)/g)]
    .map((m) => parseFloat(m[1].replace(/[\s,]/g, '')))
    .filter((n) => n > 0 && n < 1_000_000);

  if (numbers.length === 0) return {};
  if (numbers.length === 1) return { min: numbers[0], currency, period };
  return { min: Math.min(...numbers), max: Math.max(...numbers), currency, period };
}

function matchesSkills(text: string, skills: JobFilters['skills']): boolean {
  if (skills.length === 0) return true;
  const lower = text.toLowerCase();
  return skills.some((skill) => {
    const option = SKILL_OPTIONS.find((o) => o.id === skill);
    return option?.keywords.some((kw) => lower.includes(kw.toLowerCase()));
  });
}

function matchesQuery(text: string, query: string): boolean {
  if (!query.trim()) return true;
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const lower = text.toLowerCase();
  return terms.some((term) => lower.includes(term));
}

export function filterJobs(jobs: JobListing[], filters: JobFilters): JobListing[] {
  return jobs.filter((job) => {
    const blob = [job.title, job.company, job.description ?? '', job.tags.join(' ')].join(' ');

    if (!matchesQuery(blob, filters.query) && !matchesSkills(blob, filters.skills)) {
      return false;
    }

    if (filters.workFormat === 'remote' && !job.remote) return false;

    if (filters.onlyWithSalary) {
      const usd =
        normalizeSalaryToUsd(job.salaryMin ?? 0, job.salaryCurrency, job.salaryPeriod) ??
        (job.salaryMin ? normalizeSalaryToUsd(job.salaryMin, job.salaryCurrency, 'month') : null);

      if (!usd && !job.description?.match(/\$|€|₽|salary|зарплат|доход/i)) {
        return false;
      }

      if (usd && usd < filters.minSalary) return false;
    }

    if (filters.skills.length > 0 && !matchesSkills(blob, filters.skills)) {
      return false;
    }

    return true;
  });
}

export function scoreJob(job: JobListing, filters: JobFilters): number {
  const blob = [job.title, job.description ?? '', job.tags.join(' ')].join(' ').toLowerCase();
  let score = 0;

  for (const skill of filters.skills) {
    const option = SKILL_OPTIONS.find((o) => o.id === skill);
    if (option?.keywords.some((kw) => blob.includes(kw.toLowerCase()))) score += 10;
  }

  if (job.remote) score += 5;
  if (job.salaryMin) {
    const usd = normalizeSalaryToUsd(job.salaryMin, job.salaryCurrency, job.salaryPeriod);
    if (usd && usd >= filters.minSalary) score += 15;
  }
  if (job.source === 'api') score += 2;

  return score;
}

export function sortJobs(jobs: JobListing[], filters: JobFilters): JobListing[] {
  return [...jobs].sort((a, b) => scoreJob(b, filters) - scoreJob(a, filters));
}
