import { useEffect, useMemo, useState } from 'react';
import type { SkillTag } from '../types';
import {
  ALL_SURVEY_SKILLS,
  SELF_RATING_HINTS,
  SELF_RATING_LABELS,
  SURVEY_CATEGORIES,
  countAnswered,
  formatSurveyReport,
  loadSurveyAnswers,
  saveSurveyAnswers,
  seedDemoProfile,
  surveyAnswersToSkillTags,
  type SelfRating,
  type SurveyAnswers,
} from '../config/skillSurvey';
import './SkillSurvey.css';

interface SkillSurveyProps {
  onApplySkills?: (skills: SkillTag[]) => void;
  onAnswersChange?: (answers: SurveyAnswers) => void;
}

export function SkillSurvey({ onApplySkills, onAnswersChange }: SkillSurveyProps) {
  const [answers, setAnswers] = useState<SurveyAnswers>(loadSurveyAnswers);
  const [copied, setCopied] = useState(false);
  const [showUnanswered, setShowUnanswered] = useState(false);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const answered = countAnswered(answers);
  const total = ALL_SURVEY_SKILLS.length;
  const progress = Math.round((answered / total) * 100);

  const summary = useMemo(() => {
    const groups: Record<SelfRating, string[]> = {
      confident: [],
      with_ai: [],
      basic: [],
      learning: [],
      none: [],
    };
    for (const skill of ALL_SURVEY_SKILLS) {
      const r = answers[skill.id];
      if (r) groups[r].push(skill.label);
    }
    return groups;
  }, [answers]);

  useEffect(() => {
    onAnswersChange?.(answers);
  }, [answers, onAnswersChange]);

  function setRating(skillId: string, rating: SelfRating) {
    const next = { ...answers, [skillId]: rating };
    setAnswers(next);
    saveSurveyAnswers(next);
  }

  function resetAll() {
    setAnswers({});
    saveSurveyAnswers({});
  }

  async function copyReport() {
    await navigator.clipboard.writeText(formatSurveyReport(answers));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function applyToFilters() {
    onApplySkills?.(surveyAnswersToSkillTags(answers));
  }

  function toggleCategory(id: string) {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section className="survey">
      <div className="survey__head">
        <div>
          <h2>Опросник навыков</h2>
          <p className="survey__intro">
            Лёгкая самооценка — без тестов. Отметь уровень по каждому пункту. Занимает ~5–10
            минут.
          </p>
        </div>
        <div className="survey__progress-wrap">
          <span className="survey__progress-label">
            {answered} / {total}
          </span>
          <div className="survey__progress-bar">
            <div className="survey__progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="survey__legend">
        {(Object.keys(SELF_RATING_LABELS) as SelfRating[]).map((key) => (
          <span key={key} className={`survey__legend-item survey__legend-item--${key}`}>
            <strong>{SELF_RATING_LABELS[key]}</strong> — {SELF_RATING_HINTS[key]}
          </span>
        ))}
      </div>

      <div className="survey__toolbar">
        <label className="survey__toggle">
          <input
            type="checkbox"
            checked={showUnanswered}
            onChange={(e) => setShowUnanswered(e.target.checked)}
          />
          Только неотмеченные
        </label>
        <button type="button" className="survey__btn survey__btn--ghost" onClick={resetAll}>
          Сбросить всё
        </button>
        <button
          type="button"
          className="survey__btn survey__btn--ghost"
          onClick={() => {
            const seeded = seedDemoProfile();
            setAnswers(seeded);
            saveSurveyAnswers(seeded);
          }}
        >
          Демо-профиль
        </button>
      </div>

      <div className="survey__categories">
        {SURVEY_CATEGORIES.map((cat) => {
          const catSkills = showUnanswered
            ? cat.skills.filter((s) => !answers[s.id])
            : cat.skills;
          if (catSkills.length === 0) return null;
          const isOpen = !collapsed[cat.id];

          return (
            <div key={cat.id} className="survey__category">
              <button
                type="button"
                className="survey__category-head"
                onClick={() => toggleCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="survey__category-meta">
                  {cat.skills.filter((s) => answers[s.id]).length}/{cat.skills.length}
                  <span className="survey__chevron">{isOpen ? '▾' : '▸'}</span>
                </span>
              </button>

              {isOpen && (
                <div className="survey__skills">
                  {catSkills.map((skill) => (
                    <div key={skill.id} className="survey__skill">
                      <div className="survey__skill-info">
                        <span className="survey__skill-label">{skill.label}</span>
                        {skill.hint && <span className="survey__skill-hint">{skill.hint}</span>}
                      </div>
                      <div className="survey__ratings">
                        {(Object.keys(SELF_RATING_LABELS) as SelfRating[]).map((rating) => (
                          <button
                            key={rating}
                            type="button"
                            title={SELF_RATING_HINTS[rating]}
                            className={`survey__rate survey__rate--${rating} ${
                              answers[skill.id] === rating ? 'survey__rate--active' : ''
                            }`}
                            onClick={() => setRating(skill.id, rating)}
                          >
                            {SELF_RATING_LABELS[rating]}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {answered > 0 && (
        <div className="survey__summary">
          <h3>Твой профиль по ответам</h3>
          <div className="survey__summary-grid">
            {(Object.keys(SELF_RATING_LABELS) as SelfRating[])
              .filter((k) => summary[k].length > 0)
              .map((key) => (
                <div key={key} className={`survey__summary-card survey__summary-card--${key}`}>
                  <h4>
                    {SELF_RATING_LABELS[key]} ({summary[key].length})
                  </h4>
                  <p>{summary[key].join(' · ')}</p>
                </div>
              ))}
          </div>

          <div className="survey__actions">
            <button type="button" className="survey__btn survey__btn--primary" onClick={copyReport}>
              {copied ? 'Скопировано ✓' : 'Скопировать отчёт'}
            </button>
            {onApplySkills && (
              <button type="button" className="survey__btn survey__btn--secondary" onClick={applyToFilters}>
                Применить к фильтрам поиска
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
