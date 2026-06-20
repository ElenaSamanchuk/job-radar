import type { JobListing } from '../types';
import { normalizeSalaryToUsd } from '../lib/filters';
import { sanitizeJobDescription, sanitizeJobTags } from '../lib/jobText';
import type { MatchProfile } from '../lib/matchProfile';
import { FIT_LABELS, matchJobToProfile } from '../lib/portfolioMatch';
import './JobCard.css';

interface Props {
  job: JobListing;
  minSalary: number;
  matchProfile: MatchProfile;
}

function formatSalary(job: JobListing): string | null {
  if (!job.salaryMin && !job.salaryMax) return null;
  const cur = job.salaryCurrency ?? 'USD';
  const period = job.salaryPeriod ?? 'month';
  const periodLabel =
    period === 'hour' ? '/час' : period === 'year' ? '/год' : period === 'project' ? '/проект' : '/мес';

  if (job.salaryMin && job.salaryMax && job.salaryMin !== job.salaryMax) {
    return `${job.salaryMin}–${job.salaryMax} ${cur} ${periodLabel}`;
  }
  return `${job.salaryMin ?? job.salaryMax} ${cur} ${periodLabel}`;
}

export function JobCard({ job, minSalary, matchProfile }: Props) {
  const salary = formatSalary(job);
  const usd = job.salaryMin
    ? normalizeSalaryToUsd(job.salaryMin, job.salaryCurrency, job.salaryPeriod)
    : null;
  const meetsMin = usd ? usd >= minSalary : null;
  const match = matchJobToProfile(job, matchProfile);
  const displayTags = sanitizeJobTags(job.tags).slice(0, 6);
  const description = sanitizeJobDescription(job.description);

  return (
    <article className="job-card">
      <div className="job-card__head">
        <h3>
          <a href={job.url} target="_blank" rel="noreferrer">
            {job.title}
          </a>
        </h3>
        <p className="job-card__meta">
          {job.company} · {job.platform}
          {job.location ? ` · ${job.location}` : ''}
        </p>
      </div>

      <div className="job-card__badges">
        <span className={`job-card__badge job-card__badge--fit-${match.level}`}>
          {FIT_LABELS[match.level]}
        </span>
        {job.remote && <span className="job-card__badge job-card__badge--remote">Remote</span>}
        {job.source === 'api' && <span className="job-card__badge job-card__badge--api">API</span>}
        {meetsMin === true && (
          <span className="job-card__badge job-card__badge--salary">≥ ${minSalary}</span>
        )}
        {meetsMin === false && salary && (
          <span className="job-card__badge job-card__badge--low">Ниже ${minSalary}</span>
        )}
      </div>

      {salary && <p className="job-card__salary">{salary}</p>}

      <div className="job-card__match">
        <p className="job-card__match-note">{match.note}</p>
        {match.matched.length > 0 && (
          <p>
            <strong>Совпадает:</strong> {match.matched.join(' · ')}
          </p>
        )}
        {match.gaps.length > 0 && (
          <p className="job-card__gaps">
            <strong>Пробелы:</strong> {match.gaps.join(' · ')}
          </p>
        )}
      </div>

      {description && <p className="job-card__desc">{description}</p>}

      {displayTags.length > 0 && (
        <div className="job-card__tags">
          {displayTags.map((tag) => (
            <span key={tag} className="job-card__tag">
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
