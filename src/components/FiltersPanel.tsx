import type { JobFilters, SkillTag } from '../types';
import {
  INITIAL_FILTERS,
  clearSavedFilters,
  saveFilters,
  skillsByTier,
  SKILL_TIER_LABELS,
} from '../config/defaults';
import type { SkillTier } from '../config/skills';
import { PLATFORMS } from '../config/platforms';
import './FiltersPanel.css';

interface Props {
  filters: JobFilters;
  onChange: (filters: JobFilters) => void;
  onSearch: () => void;
  loading: boolean;
}

export function FiltersPanel({ filters, onChange, onSearch, loading }: Props) {
  const update = (patch: Partial<JobFilters>) => {
    const next = { ...filters, ...patch };
    onChange(next);
    saveFilters(next);
  };

  const toggleSkill = (skill: SkillTag) => {
    const skills = filters.skills.includes(skill)
      ? filters.skills.filter((s) => s !== skill)
      : [...filters.skills, skill];
    update({ skills });
  };

  const togglePlatform = (id: string) => {
    const allIds = PLATFORMS.map((p) => p.id);
    const current = filters.platforms.length === 0 ? allIds : filters.platforms;
    const next = current.includes(id) ? current.filter((p) => p !== id) : [...current, id];
    update({ platforms: next.length === allIds.length ? [] : next });
  };

  return (
    <aside className="filters">
      <div className="filters__header">
        <h2>Фильтры</h2>
        <button
          type="button"
          className="filters__reset"
          onClick={() => {
            clearSavedFilters();
            onChange(INITIAL_FILTERS);
            onSearch();
          }}
        >
          Сбросить
        </button>
      </div>

      <label className="field">
        <span>Поисковый запрос</span>
        <input
          value={filters.query}
          onChange={(e) => update({ query: e.target.value })}
          placeholder="например: remote, tilda, landing"
        />
      </label>

      {(['core', 'adjacent', 'quick'] as SkillTier[]).map((tier) => (
        <fieldset key={tier} className="fieldset fieldset--tier">
          <legend>{SKILL_TIER_LABELS[tier]}</legend>
          <div className="chips">
            {skillsByTier(tier).map((skill) => (
              <button
                key={skill.id}
                type="button"
                title={skill.hint}
                className={`chip chip--${tier} ${filters.skills.includes(skill.id) ? 'chip--active' : ''}`}
                onClick={() => toggleSkill(skill.id)}
              >
                {skill.label}
              </button>
            ))}
          </div>
        </fieldset>
      ))}

      <div className="field-grid">
        <label className="field">
          <span>Формат</span>
          <select
            value={filters.workFormat}
            onChange={(e) => update({ workFormat: e.target.value as JobFilters['workFormat'] })}
          >
            <option value="remote">Удалённо</option>
            <option value="hybrid">Гибрид</option>
            <option value="onsite">Офис</option>
            <option value="any">Любой</option>
          </select>
        </label>

        <label className="field">
          <span>Занятость</span>
          <select
            value={filters.employmentType}
            onChange={(e) =>
              update({ employmentType: e.target.value as JobFilters['employmentType'] })
            }
          >
            <option value="any">Любая</option>
            <option value="full_time">Полная</option>
            <option value="part_time">Частичная</option>
            <option value="contract">Контракт</option>
            <option value="freelance">Фриланс</option>
          </select>
        </label>

        <label className="field">
          <span>Опыт</span>
          <select
            value={filters.experience}
            onChange={(e) => update({ experience: e.target.value as JobFilters['experience'] })}
          >
            <option value="any">Любой</option>
            <option value="junior">Junior</option>
            <option value="middle">Middle</option>
            <option value="senior">Senior</option>
            <option value="lead">Lead</option>
          </select>
        </label>

        <label className="field">
          <span>Мин. оплата</span>
          <input
            type="number"
            min={0}
            step={100}
            value={filters.minSalary}
            onChange={(e) => update({ minSalary: Number(e.target.value) || 0 })}
          />
        </label>

        <label className="field">
          <span>Валюта</span>
          <select
            value={filters.salaryCurrency}
            onChange={(e) =>
              update({ salaryCurrency: e.target.value as JobFilters['salaryCurrency'] })
            }
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="RUB">RUB</option>
            <option value="BYN">BYN</option>
            <option value="any">Любая</option>
          </select>
        </label>

        <label className="field">
          <span>Период</span>
          <select
            value={filters.salaryPeriod}
            onChange={(e) =>
              update({ salaryPeriod: e.target.value as JobFilters['salaryPeriod'] })
            }
          >
            <option value="month">В месяц</option>
            <option value="hour">В час</option>
            <option value="year">В год</option>
            <option value="project">За проект</option>
            <option value="any">Любой</option>
          </select>
        </label>
      </div>

      <label className="field">
        <span>Локация (для контекста)</span>
        <input
          value={filters.location}
          onChange={(e) => update({ location: e.target.value })}
          placeholder="например: Belarus"
        />
      </label>

      <div className="toggles">
        <label className="toggle">
          <input
            type="checkbox"
            checked={filters.belarusFriendly}
            onChange={(e) => update({ belarusFriendly: e.target.checked })}
          />
          <span>Только площадки, доступные из Беларуси</span>
        </label>
        <label className="toggle">
          <input
            type="checkbox"
            checked={filters.worldwideRemote}
            onChange={(e) => update({ worldwideRemote: e.target.checked })}
          />
          <span>Worldwide remote</span>
        </label>
        <label className="toggle">
          <input
            type="checkbox"
            checked={filters.onlyWithSalary}
            onChange={(e) => update({ onlyWithSalary: e.target.checked })}
          />
          <span>Только с указанной оплатой ≥ минимума</span>
        </label>
      </div>

      <fieldset className="fieldset">
        <legend>Площадки ({filters.platforms.length || 'все'})</legend>
        <div className="platform-grid">
          {PLATFORMS.map((p) => {
            const active =
              filters.platforms.length === 0 || filters.platforms.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                className={`platform-chip ${active ? 'platform-chip--active' : ''}`}
                onClick={() => togglePlatform(p.id)}
                title={p.hasApi ? 'Есть API' : 'Только ссылка поиска'}
              >
                {p.name}
                {p.hasApi && <span className="api-dot" />}
              </button>
            );
          })}
        </div>
      </fieldset>

      <button type="button" className="search-btn" onClick={onSearch} disabled={loading}>
        {loading ? 'Ищем…' : 'Найти вакансии'}
      </button>
    </aside>
  );
}
