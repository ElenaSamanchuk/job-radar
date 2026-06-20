export type WorkFormat = 'remote' | 'hybrid' | 'onsite' | 'any';
export type EmploymentType = 'full_time' | 'part_time' | 'contract' | 'freelance' | 'any';
export type ExperienceLevel = 'junior' | 'middle' | 'senior' | 'lead' | 'any';
export type SalaryPeriod = 'month' | 'hour' | 'year' | 'project' | 'any';
export type SalaryCurrency = 'USD' | 'EUR' | 'BYN' | 'RUB' | 'any';

export type SkillTag =
  | 'tilda'
  | 'tilda_zero'
  | 'html_css_js'
  | 'ai'
  | 'vibecoder'
  | 'react'
  | 'autotests'
  | 'figma_ai'
  | 'no_code'
  | 'webflow'
  | 'framer'
  | 'wordpress'
  | 'landing'
  | 'funnels'
  | 'design'
  | 'seo'
  | 'ux_ui'
  | 'integrations'
  | 'ecommerce'
  | 'analytics'
  | 'qa'
  | 'animation'
  | 'cro'
  | 'edtech'
  | 'email_landing'
  | 'taplink'
  | 'cursor_tools'
  | 'craftum'
  | 'n8n'
  | 'tailwind'
  | 'git_github'
  | 'typescript'
  | 'vercel'
  | 'shopify'
  | 'gsap'
  | 'getcourse'
  | 'telegram'
  | 'supabase'
  | 'heatmaps'
  | 'stripe'
  | 'bubble'
  | 'marquiz'
  | 'python'
  | 'nodejs'
  | 'sql_db'
  | 'csharp_java'
  | 'adobe';

export interface JobFilters {
  query: string;
  skills: SkillTag[];
  workFormat: WorkFormat;
  employmentType: EmploymentType;
  experience: ExperienceLevel;
  minSalary: number;
  salaryCurrency: SalaryCurrency;
  salaryPeriod: SalaryPeriod;
  location: string;
  belarusFriendly: boolean;
  worldwideRemote: boolean;
  onlyWithSalary: boolean;
  platforms: string[];
  languages: string[];
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  platform: string;
  platformId: string;
  url: string;
  location?: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
  salaryPeriod?: SalaryPeriod;
  description?: string;
  tags: string[];
  postedAt?: string;
  remote: boolean;
  source: 'api' | 'link';
}

export interface PlatformDefinition {
  id: string;
  name: string;
  region: 'global' | 'cis' | 'eu' | 'us';
  hasApi: boolean;
  belarusFriendly: boolean;
  buildSearchUrl: (filters: JobFilters) => string;
  apiEndpoint?: string;
}

export interface SearchResult {
  jobs: JobListing[];
  platformLinks: Array<{ platform: PlatformDefinition; url: string }>;
  fetchedAt: string;
  errors: string[];
}
