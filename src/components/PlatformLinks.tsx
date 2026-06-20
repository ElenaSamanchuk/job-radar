import type { PlatformDefinition } from '../types';
import { HH_SAVED_SEARCHES } from '../config/curatedVacancies';
import './PlatformLinks.css';

interface Props {
  links: Array<{ platform: PlatformDefinition; url: string }>;
}

export function PlatformLinks({ links }: Props) {
  return (
    <section className="platform-links">
      <h2>Поиск на площадках</h2>
      <p className="platform-links__hint">
        Для hh.ru, Djinni, Upwork и других открывается готовая ссылка с вашими фильтрами.
        Вакансии с API загружаются автоматически ниже.
      </p>
      <div className="platform-links__grid">
        {links.map(({ platform, url }) => (
          <a
            key={platform.id}
            className="platform-link"
            href={url}
            target="_blank"
            rel="noreferrer"
          >
            <strong>{platform.name}</strong>
            <span>{platform.hasApi ? 'API + ссылка' : 'Открыть поиск'}</span>
          </a>
        ))}
      </div>

      <div className="platform-links__hh">
        <h3>Подписки hh.ru (расширенный поиск)</h3>
        <div className="platform-links__grid">
          {HH_SAVED_SEARCHES.map((s) => (
            <a key={s.url} className="platform-link" href={s.url} target="_blank" rel="noreferrer">
              <strong>{s.label}</strong>
              <span>Удалённо · открыть</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
