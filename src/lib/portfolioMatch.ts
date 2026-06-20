import type { JobListing } from '../types';
import { getSkillOption } from '../config/skills';
import type { MatchProfile, SkillLevel } from './matchProfile';

export type FitLevel = 'exact' | 'upskill' | 'questionable';

export interface JobMatch {
  level: FitLevel;
  score: number;
  matched: string[];
  gaps: string[];
  note: string;
}

const JOB_SIGNALS: Array<{ keys: string[]; skillId: string }> = [
  { keys: ['tilda', 'тильда'], skillId: 'tilda' },
  { keys: ['zero block', 'zero-block', 'zeroblock'], skillId: 'tilda_zero' },
  { keys: ['html', 'css', 'javascript', 'frontend', 'верстальщ'], skillId: 'html_css_js' },
  { keys: ['landing', 'лендинг', 'посадочн'], skillId: 'landing' },
  { keys: ['funnel', 'воронк', 'quiz', 'квиз', 'gamif'], skillId: 'funnels' },
  { keys: ['no-code', 'no code', 'low-code', 'nocode'], skillId: 'no_code' },
  { keys: ['ux design', 'ui design', ' ux ', ' ui ', 'cta', 'конверси'], skillId: 'ux_ui' },
  { keys: ['crm', 'интеграц', 'webhook', ' zapier '], skillId: 'integrations' },
  { keys: ['e-commerce', 'ecommerce', 'каталог', 'корзин'], skillId: 'ecommerce' },
  { keys: ['анимац', 'animation', 'механик', 'таймер'], skillId: 'animation' },
  { keys: [' qa ', 'тестирован', 'приёмк', 'quality assurance'], skillId: 'qa' },
  { keys: ['мобильн', 'mobile app', ' ios ', ' android '], skillId: 'qa' },
  { keys: ['a/b', 'ab test', 'cro'], skillId: 'cro' },
  { keys: [' seo ', 'search engine optimization'], skillId: 'seo' },
  { keys: ['figma', 'прототип'], skillId: 'figma_ai' },
  { keys: ['designer', 'дизайнер', 'web design'], skillId: 'design' },
  { keys: ['analytics', 'аналитик', 'pixel', 'gtm'], skillId: 'analytics' },
  { keys: ['playwright', 'cypress', 'autotest', 'e2e'], skillId: 'autotests' },
  { keys: ['webflow'], skillId: 'webflow' },
  { keys: ['wordpress', 'elementor'], skillId: 'wordpress' },
  { keys: ['vibecoder', 'vibe coder', 'вайбкодер'], skillId: 'vibecoder' },
  { keys: ['edtech', 'foodtech', 'онлайн-школ'], skillId: 'edtech' },
  { keys: ['email', 'рассыл'], skillId: 'email_landing' },
  { keys: ['taplink', 'linktree'], skillId: 'taplink' },
  { keys: ['llm', 'gpt', 'claude', 'openai', 'artificial intelligence', 'нейросет', ' chatgpt '], skillId: 'ai' },
  { keys: ['cursor', 'v0', 'lovable', 'bolt'], skillId: 'cursor_tools' },
  { keys: ['react', 'next.js', 'nextjs'], skillId: 'react' },
  { keys: ['framer'], skillId: 'framer' },
  { keys: ['craftum', 'flexbe'], skillId: 'craftum' },
  { keys: ['n8n', 'zapier', 'make.com'], skillId: 'n8n' },
  { keys: ['tailwind', 'tailwindcss'], skillId: 'tailwind' },
  { keys: ['git', 'github', 'gitlab'], skillId: 'git_github' },
  { keys: ['typescript'], skillId: 'typescript' },
  { keys: ['vercel', 'netlify', 'deploy'], skillId: 'vercel' },
  { keys: ['shopify', 'liquid theme'], skillId: 'shopify' },
  { keys: ['gsap', 'scrolltrigger', 'greensock'], skillId: 'gsap' },
  { keys: ['getcourse', 'геткурс', 'amocrm', 'salebot'], skillId: 'getcourse' },
  { keys: ['marquiz', 'outgrow', 'typeform'], skillId: 'marquiz' },
  { keys: ['hotjar', 'clarity', 'heatmap', 'session record'], skillId: 'heatmaps' },
  { keys: ['telegram bot', 'telegram mini', 'телеграм бот', 'telegraf'], skillId: 'telegram' },
  { keys: ['python', 'питон', 'fastapi'], skillId: 'python' },
  { keys: ['node.js', 'nodejs', 'express'], skillId: 'nodejs' },
  { keys: ['sql', 'postgres', 'mysql', 'database', 'база данных'], skillId: 'sql_db' },
  { keys: ['supabase', 'firebase'], skillId: 'supabase' },
  { keys: ['c#', 'csharp', '.net', 'java', 'spring'], skillId: 'csharp_java' },
  { keys: ['adobe', 'photoshop', 'illustrator'], skillId: 'adobe' },
  { keys: ['stripe', 'checkout', 'payment gateway'], skillId: 'stripe' },
  { keys: ['bubble.io', 'bubble'], skillId: 'bubble' },
];

function levelPoints(level: SkillLevel): number {
  if (level === 'strong') return 3;
  if (level === 'partial') return 2;
  return 1;
}

/** Паддинг пробелами — короткие ключи вроде « seo » не ловят «email» */
function blobIncludes(blob: string, keyword: string): boolean {
  const needle = keyword.toLowerCase().trim();
  if (!needle) return false;
  if (needle.length <= 4 && !needle.includes(' ')) {
    return ` ${blob} `.includes(` ${needle} `);
  }
  return blob.includes(needle);
}

export function matchJobToProfile(job: JobListing, profile: MatchProfile): JobMatch {
  const emptySurveyNote = 'Заполните опросник навыков — оценка станет точнее под ваш профиль.';

  if (!profile.hasSurvey || profile.skills.length === 0) {
    return {
      level: 'questionable',
      score: 0,
      matched: [],
      gaps: [],
      note: emptySurveyNote,
    };
  }

  const blob = ` ${[job.title, job.company, job.description ?? '', job.tags.join(' ')].join(' ').toLowerCase()} `;

  const matched: string[] = [];
  const gaps: string[] = [];
  let score = 0;

  for (const signal of JOB_SIGNALS) {
    if (!signal.keys.some((key) => blobIncludes(blob, key))) continue;

    const skill = profile.skills.find((item) => item.id === signal.skillId);
    const option = getSkillOption(signal.skillId as never);
    if (!skill || !option) continue;

    if (skill.level === 'strong') {
      matched.push(skill.label);
      score += levelPoints('strong');
    } else if (skill.level === 'partial') {
      matched.push(`${skill.label} (рядом)`);
      score += levelPoints('partial');
    } else {
      matched.push(`${skill.label} (освою быстро)`);
      score += levelPoints('quick_learn');
      if (option.hint) gaps.push(option.hint);
    }
  }

  let level: FitLevel;
  if (score >= 12 && gaps.length <= 2) {
    level = 'exact';
  } else if (score >= 5) {
    level = 'upskill';
  } else {
    level = 'questionable';
  }

  const note =
    level === 'exact'
      ? 'Ваши навыки закрывают вакансию — можно откликаться уверенно.'
      : level === 'upskill'
        ? 'Ядро совпадает; в отклике покажите ближайший опыт и что быстро доберёте.'
        : 'Слабое пересечение — имеет смысл, если готовы быстро закрыть пробелы.';

  return { level, score, matched: [...new Set(matched)], gaps: [...new Set(gaps)], note };
}

export const FIT_LABELS: Record<FitLevel, string> = {
  exact: 'Точно подходит',
  upskill: 'Подтянуть',
  questionable: 'Под вопросом',
};
