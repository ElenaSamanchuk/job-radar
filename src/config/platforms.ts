import type { JobFilters, PlatformDefinition } from '../types';
import { buildSearchQuery } from './defaults';

function enc(value: string): string {
  return encodeURIComponent(value);
}

function salaryToRub(minUsd: number): number {
  return Math.round(minUsd * 90);
}

export const PLATFORMS: PlatformDefinition[] = [
  {
    id: 'hh',
    name: 'HeadHunter (hh.ru)',
    region: 'cis',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: (f) => {
      const q = buildSearchQuery(f);
      const params = new URLSearchParams({
        text: q,
        schedule: 'remote',
        only_with_salary: f.onlyWithSalary ? 'true' : 'false',
      });
      if (f.minSalary && f.salaryCurrency === 'USD') {
        params.set('salary', String(f.minSalary));
        params.set('currency_code', 'USD');
      } else if (f.minSalary) {
        params.set('salary', String(salaryToRub(f.minSalary)));
        params.set('currency_code', 'RUR');
      }
      return `https://hh.ru/search/vacancy?${params}`;
    },
  },
  {
    id: 'djinni',
    name: 'Djinni',
    region: 'cis',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: (f) => {
      const q = buildSearchQuery(f);
      return `https://djinni.co/jobs/?primary_keyword=NoCode&remote=1&search=${enc(q)}`;
    },
  },
  {
    id: 'remoteok',
    name: 'Remote OK',
    region: 'global',
    hasApi: true,
    belarusFriendly: true,
    apiEndpoint: '/api/remoteok',
    buildSearchUrl: (f) => `https://remoteok.com/?search=${enc(buildSearchQuery(f))}`,
  },
  {
    id: 'remotive',
    name: 'Remotive',
    region: 'global',
    hasApi: true,
    belarusFriendly: true,
    apiEndpoint: '/api/remotive',
    buildSearchUrl: (f) => `https://remotive.com/remote-jobs/search?query=${enc(buildSearchQuery(f))}`,
  },
  {
    id: 'jobicy',
    name: 'Jobicy',
    region: 'global',
    hasApi: true,
    belarusFriendly: true,
    apiEndpoint: '/api/jobicy',
    buildSearchUrl: (f) => `https://jobicy.com/jobs?query=${enc(buildSearchQuery(f))}`,
  },
  {
    id: 'arbeitnow',
    name: 'Arbeitnow',
    region: 'global',
    hasApi: true,
    belarusFriendly: true,
    apiEndpoint: '/api/arbeitnow',
    buildSearchUrl: (f) => `https://www.arbeitnow.com/jobs?search=${enc(buildSearchQuery(f))}`,
  },
  {
    id: 'weworkremotely',
    name: 'We Work Remotely',
    region: 'global',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: (f) => `https://weworkremotely.com/remote-jobs/search?term=${enc(buildSearchQuery(f))}`,
  },
  {
    id: 'vibecodecareers',
    name: 'VibeCodeCareers',
    region: 'global',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: (f) => `https://vibecodecareers.com/?s=${enc(buildSearchQuery(f))}`,
  },
  {
    id: 'webflow_jobs',
    name: 'Webflow.jobs',
    region: 'global',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: () => 'https://www.webflow.jobs/?remote=true',
  },
  {
    id: 'flowremote',
    name: 'FlowRemote',
    region: 'global',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: () => 'https://www.flowremote.io/',
  },
  {
    id: 'onlinejobs',
    name: 'OnlineJobs.ph',
    region: 'global',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: (f) =>
      `https://www.onlinejobs.ph/jobseekers/jobsearch?jobkeyword=${enc(buildSearchQuery(f))}`,
  },
  {
    id: 'upwork',
    name: 'Upwork',
    region: 'global',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: (f) => `https://www.upwork.com/nx/search/jobs/?q=${enc(buildSearchQuery(f))}`,
  },
  {
    id: 'freelancer',
    name: 'Freelancer.com',
    region: 'global',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: (f) =>
      `https://www.freelancer.com/jobs/?keyword=${enc(buildSearchQuery(f))}`,
  },
  {
    id: 'contra',
    name: 'Contra',
    region: 'global',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: (f) => `https://contra.com/opportunities?search=${enc(buildSearchQuery(f))}`,
  },
  {
    id: 'tilda_experts',
    name: 'Tilda Experts',
    region: 'global',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: () => 'https://tilda.cc/ru/experts/',
  },
  {
    id: 'habr_career',
    name: 'Хабр Карьера',
    region: 'cis',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: (f) => `https://career.habr.com/vacancies?q=${enc(buildSearchQuery(f))}&remote=true`,
  },
  {
    id: 'finder',
    name: 'Finder.work',
    region: 'cis',
    hasApi: false,
    belarusFriendly: true,
    buildSearchUrl: (f) => `https://finder.work/vacancies?search=${enc(buildSearchQuery(f))}`,
  },
];

export function getActivePlatforms(filters: JobFilters): PlatformDefinition[] {
  if (filters.platforms.length === 0) {
    return filters.belarusFriendly
      ? PLATFORMS.filter((p) => p.belarusFriendly)
      : PLATFORMS;
  }
  return PLATFORMS.filter((p) => filters.platforms.includes(p.id));
}
