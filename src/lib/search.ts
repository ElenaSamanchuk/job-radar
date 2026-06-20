import type { JobFilters, JobListing, SearchResult } from '../types';
import { getActivePlatforms } from '../config/platforms';
import { parseSalaryFromText } from './filters';
import { sanitizeJobDescription, sanitizeJobTags, sanitizePlainText, stripHtml } from './jobText';

const API_SOURCES = {
  remoteok: 'https://remoteok.com/api',
  remotive: 'https://remotive.com/api/remote-jobs',
  jobicy: 'https://jobicy.com/api/v2/remote-jobs?count=50',
  arbeitnow: 'https://www.arbeitnow.com/api/job-board-api',
} as const;

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}
function makeId(platform: string, externalId: string | number): string {
  return `${platform}-${externalId}`;
}

async function fetchRemoteOk(): Promise<JobListing[]> {
  const data = await fetchJson<Array<Record<string, unknown>>>(API_SOURCES.remoteok);
  return data
    .filter((item) => item.id && item.position)
    .map((item) => {
      const salaryText = String(item.salary ?? '');
      const parsed = parseSalaryFromText(salaryText);
      return {
        id: makeId('remoteok', String(item.id)),
        title: stripHtml(String(item.position)),
        company: stripHtml(String(item.company ?? 'Unknown')),
        platform: 'Remote OK',
        platformId: 'remoteok',
        url: item.url ? String(item.url) : `https://remoteok.com/remote-jobs/${item.id}`,
        location: item.location ? String(item.location) : undefined,
        salaryMin: parsed.min,
        salaryMax: parsed.max,
        salaryCurrency: parsed.currency,
        salaryPeriod: parsed.period,
        description: sanitizeJobDescription(item.description ? String(item.description) : undefined),
        tags: sanitizeJobTags(Array.isArray(item.tags) ? item.tags : []),
        postedAt: item.date ? String(item.date) : undefined,
        remote: true,
        source: 'api' as const,
      };
    });
}

async function fetchRemotive(): Promise<JobListing[]> {
  const data = await fetchJson<{ jobs?: Array<Record<string, unknown>> }>(API_SOURCES.remotive);
  return (data.jobs ?? []).map((item) => {
    const salaryText = String(item.salary ?? '');
    const parsed = parseSalaryFromText(salaryText);
    return {
      id: makeId('remotive', String(item.id)),
      title: sanitizePlainText(String(item.title)) ?? String(item.title),
      company: sanitizePlainText(String(item.company_name ?? 'Unknown')) ?? 'Unknown',
      platform: 'Remotive',
      platformId: 'remotive',
      url: String(item.url),
      location: item.candidate_required_location
        ? String(item.candidate_required_location)
        : 'Worldwide',
      salaryMin: parsed.min,
      salaryMax: parsed.max,
      salaryCurrency: parsed.currency,
      salaryPeriod: parsed.period,
      description: sanitizeJobDescription(item.description ? String(item.description) : undefined),
      tags: sanitizeJobTags(Array.isArray(item.tags) ? item.tags : []),
      postedAt: item.publication_date ? String(item.publication_date) : undefined,
      remote: true,
      source: 'api' as const,
    };
  });
}

async function fetchJobicy(): Promise<JobListing[]> {
  const data = await fetchJson<{ jobs?: Array<Record<string, unknown>> }>(API_SOURCES.jobicy);
  return (data.jobs ?? []).map((item) => {
    const salaryText = [item.annualSalaryMin, item.annualSalaryMax, item.salary]
      .filter(Boolean)
      .join(' ');
    const parsed = parseSalaryFromText(salaryText || String(item.jobType ?? ''));
    return {
      id: makeId('jobicy', String(item.id)),
      title: String(item.jobTitle ?? item.title ?? 'Untitled'),
      company: String(item.companyName ?? 'Unknown'),
      platform: 'Jobicy',
      platformId: 'jobicy',
      url: String(item.url),
      location: item.jobGeo ? String(item.jobGeo) : 'Remote',
      salaryMin: parsed.min,
      salaryMax: parsed.max,
      salaryCurrency: parsed.currency ?? 'USD',
      salaryPeriod: item.annualSalaryMin ? 'year' : parsed.period,
      description: sanitizeJobDescription(item.jobExcerpt ? String(item.jobExcerpt) : undefined),
      tags: sanitizeJobTags(item.jobIndustry ? [String(item.jobIndustry)] : []),
      postedAt: item.pubDate ? String(item.pubDate) : undefined,
      remote: true,
      source: 'api' as const,
    };
  });
}

async function fetchArbeitnow(): Promise<JobListing[]> {
  const data = await fetchJson<{ data?: Array<Record<string, unknown>> }>(API_SOURCES.arbeitnow);
  return (data.data ?? []).map((item) => {
    const rawTags = Array.isArray(item.tags) ? item.tags : [];
    const tags = sanitizeJobTags(rawTags);
    const remote = tags.some((t) => t.toLowerCase().includes('remote')) || Boolean(item.remote);
    return {
      id: makeId('arbeitnow', String(item.slug ?? item.url)),
      title: String(item.title),
      company: String(item.company_name ?? item.company ?? 'Unknown'),
      platform: 'Arbeitnow',
      platformId: 'arbeitnow',
      url: `https://www.arbeitnow.com${item.url}`,
      location: remote ? 'Remote' : String(item.location ?? ''),
      description: sanitizeJobDescription(item.description ? String(item.description) : undefined),
      tags,
      postedAt: item.created_at ? String(item.created_at) : undefined,
      remote,
      source: 'api' as const,
    };
  });
}

export async function searchJobs(filters: JobFilters): Promise<SearchResult> {
  const platforms = getActivePlatforms(filters);
  const errors: string[] = [];
  const jobs: JobListing[] = [];

  const apiFetchers: Array<{ id: string; fn: () => Promise<JobListing[]> }> = [
    { id: 'remoteok', fn: fetchRemoteOk },
    { id: 'remotive', fn: fetchRemotive },
    { id: 'jobicy', fn: fetchJobicy },
    { id: 'arbeitnow', fn: fetchArbeitnow },
  ];

  const activeApiIds = new Set(
    platforms.filter((p) => p.hasApi).map((p) => p.id),
  );

  await Promise.all(
    apiFetchers
      .filter((f) => activeApiIds.has(f.id))
      .map(async ({ id, fn }) => {
        try {
          const result = await fn();
          jobs.push(...result);
        } catch (e) {
          errors.push(`${id}: ${e instanceof Error ? e.message : 'ошибка загрузки'}`);
        }
      }),
  );

  const platformLinks = platforms.map((platform) => ({
    platform,
    url: platform.buildSearchUrl(filters),
  }));

  return {
    jobs,
    platformLinks,
    fetchedAt: new Date().toISOString(),
    errors,
  };
}
