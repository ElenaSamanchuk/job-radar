import { useCallback, useEffect, useMemo, useState } from 'react';
import type { JobFilters, JobListing, SearchResult } from './types';
import {
  INITIAL_FILTERS,
  clearSavedFilters,
  getInitialFilters,
  saveFilters,
} from './config/defaults';
import { loadSurveyAnswers, type SurveyAnswers } from './config/skillSurvey';
import { searchJobs } from './lib/search';
import { filterJobs, sortJobs } from './lib/filters';
import { buildDefaultMatchProfile, buildMatchProfileFromSurvey } from './lib/matchProfile';
import { matchJobToProfile } from './lib/portfolioMatch';
import { FiltersPanel } from './components/FiltersPanel';
import { JobCard } from './components/JobCard';
import { PlatformLinks } from './components/PlatformLinks';
import { ApplicationTips } from './components/ApplicationTips';
import { SkillSurvey } from './components/SkillSurvey';
import './App.css';

export default function App() {
  const [surveyAnswers, setSurveyAnswers] = useState<SurveyAnswers>(() => loadSurveyAnswers());
  const [filters, setFilters] = useState<JobFilters>(() => getInitialFilters());
  const [result, setResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);

  const matchProfile = useMemo(
    () =>
      surveyAnswers && Object.keys(surveyAnswers).length > 0
        ? buildMatchProfileFromSurvey(surveyAnswers)
        : buildDefaultMatchProfile(),
    [surveyAnswers],
  );

  const learningSkills = useMemo(() => {
    return Object.entries(surveyAnswers)
      .filter(([, rating]) => rating === 'learning')
      .map(([id]) => {
        const skill = matchProfile.skills.find((item) => item.id === id);
        return { label: skill?.label ?? id };
      })
      .slice(0, 8);
  }, [surveyAnswers, matchProfile.skills]);

  const runSearch = useCallback(async (override?: JobFilters) => {
    const active = override ?? filters;
    if (override) {
      setFilters(override);
      saveFilters(override);
    }
    setLoading(true);
    try {
      const data = await searchJobs(active);
      setResult(data);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    runSearch();
  }, []);

  const visibleJobs: JobListing[] = useMemo(() => {
    if (!result) return [];
    const filtered = filterJobs(result.jobs, filters);
    return [...filtered].sort((a, b) => {
      const scoreDiff = matchJobToProfile(b, matchProfile).score - matchJobToProfile(a, matchProfile).score;
      if (scoreDiff !== 0) return scoreDiff;
      return sortJobs([a, b], filters)[0] === a ? -1 : 1;
    });
  }, [result, filters, matchProfile]);

  return (
    <div className="app">
      <header className="app__header">
        <div>
          <p className="app__eyebrow">Удалённая работа · несколько площадок</p>
          <h1>Job Radar</h1>
          <p className="app__subtitle">
            Опросник навыков → поиск вакансий → оценка «подходит / подтянуть». От $
            {INITIAL_FILTERS.minSalary}/мес · данные только в вашем браузере.
          </p>
        </div>
        {result && (
          <p className="app__updated">
            Обновлено: {new Date(result.fetchedAt).toLocaleString('ru-RU')}
          </p>
        )}
      </header>

      <div className="app__layout">
        <FiltersPanel
          filters={filters}
          onChange={setFilters}
          onSearch={runSearch}
          onReset={() => {
            clearSavedFilters();
            void runSearch({ ...INITIAL_FILTERS });
          }}
          loading={loading}
        />

        <main className="app__main">
          <SkillSurvey
            onAnswersChange={setSurveyAnswers}
            onApplySkills={(skills) => {
              const next = { ...filters, skills };
              setFilters(next);
              saveFilters(next);
            }}
          />

          <ApplicationTips learningSkills={learningSkills} />

          {result && <PlatformLinks links={result.platformLinks} />}

          {result?.errors.length ? (
            <div className="app__errors">
              {result.errors.map((err) => (
                <p key={err}>⚠ {err}</p>
              ))}
            </div>
          ) : null}

          <section className="results">
            <div className="results__head">
              <h2>
                Вакансии
                <span className="results__count">{visibleJobs.length}</span>
              </h2>
              <p className="results__note">
                {result
                  ? `Загружено с API: ${result.jobs.length}. После фильтров: ${visibleJobs.length}. `
                  : ''}
                Remote OK, Jobicy, Arbeitnow — здесь; hh.ru, Djinni, Upwork — по ссылкам выше.
              </p>
            </div>

            {loading && <p className="results__loading">Загружаем вакансии…</p>}

            {!loading && result && result.jobs.length > 0 && visibleJobs.length === 0 && (
              <div className="results__empty">
                <p>Вакансии загружены, но текущие фильтры всё отсекли.</p>
                <p>
                  Нажмите «Сбросить», снимите лишние навыки или отключите «Мин. зарплата, если
                  указана» — на Remote OK редко пишут Tilda в тексте.
                </p>
              </div>
            )}

            {!loading && (!result || result.jobs.length === 0) && visibleJobs.length === 0 && (
              <div className="results__empty">
                <p>Не удалось загрузить вакансии с API.</p>
                <p>Проверьте интернет или откройте поиск на hh.ru / Djinni по ссылкам выше.</p>
              </div>
            )}

            <div className="results__list">
              {visibleJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  minSalary={filters.minSalary}
                  matchProfile={matchProfile}
                />
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
