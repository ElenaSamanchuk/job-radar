import type { SkillTag } from '../types';
import { SKILL_OPTIONS } from './skills';

/** Самооценка — без тестов, только «насколько умею» */
export type SelfRating = 'confident' | 'with_ai' | 'basic' | 'learning' | 'none';

export const SELF_RATING_LABELS: Record<SelfRating, string> = {
  confident: 'Уверенно',
  with_ai: 'С AI',
  basic: 'Базово',
  learning: 'Учу',
  none: 'Не умею',
};

export const SELF_RATING_HINTS: Record<SelfRating, string> = {
  confident: 'В проде, без подсказок',
  with_ai: 'Cursor / AI — довожу до результата',
  basic: 'Пробовал(а), могу по шаблону',
  learning: 'Хочу / начал(а) учить',
  none: 'Не работал(а) с этим',
};

export interface SurveySkill {
  id: string;
  label: string;
  hint?: string;
  mapsTo?: SkillTag;
}

export interface SurveyCategory {
  id: string;
  label: string;
  skills: SurveySkill[];
}

export const SURVEY_CATEGORIES: SurveyCategory[] = [
  {
    id: 'builders',
    label: 'Конструкторы и лендинги',
    skills: [
      { id: 'tilda', label: 'Tilda', mapsTo: 'tilda' },
      { id: 'tilda_zero', label: 'Tilda Zero Block', mapsTo: 'tilda_zero' },
      { id: 'landing', label: 'Лендинги / посадочные', mapsTo: 'landing' },
      { id: 'funnels', label: 'Воронки / квизы / геймификация', mapsTo: 'funnels' },
      { id: 'no_code', label: 'No-code / low-code', mapsTo: 'no_code' },
      { id: 'webflow', label: 'Webflow', mapsTo: 'webflow' },
      { id: 'framer', label: 'Framer', mapsTo: 'framer' },
      { id: 'wordpress', label: 'WordPress / Elementor', mapsTo: 'wordpress' },
      { id: 'craftum', label: 'Craftum / Flexbe / Readymag', mapsTo: 'craftum' },
      { id: 'shopify', label: 'Shopify', mapsTo: 'shopify' },
      { id: 'taplink', label: 'Taplink / мультиссылка', mapsTo: 'taplink' },
      { id: 'bubble', label: 'Bubble.io', mapsTo: 'bubble' },
      { id: 'unbounce', label: 'Unbounce / Instapage' },
      { id: 'tilda_crm', label: 'Tilda CRM / Publishing' },
    ],
  },
  {
    id: 'code',
    label: 'Код и фронтенд',
    skills: [
      { id: 'html_css_js', label: 'HTML / CSS / JavaScript', mapsTo: 'html_css_js' },
      { id: 'tailwind', label: 'Tailwind CSS', mapsTo: 'tailwind' },
      { id: 'typescript', label: 'TypeScript', mapsTo: 'typescript' },
      { id: 'react', label: 'React / Next.js', mapsTo: 'react' },
      { id: 'scss', label: 'SCSS / SASS' },
      { id: 'gsap', label: 'GSAP / ScrollTrigger', mapsTo: 'gsap' },
      { id: 'animation', label: 'Анимация / механики на странице', mapsTo: 'animation' },
      { id: 'vue', label: 'Vue / Nuxt' },
      { id: 'bootstrap', label: 'Bootstrap', hint: 'с AI' },
      { id: 'jquery', label: 'jQuery', hint: 'с AI, легаси' },
    ],
  },
  {
    id: 'ai_vibe',
    label: 'AI и vibe coding',
    skills: [
      { id: 'vibecoder', label: 'Vibe coding', mapsTo: 'vibecoder' },
      { id: 'cursor_tools', label: 'Cursor', mapsTo: 'cursor_tools' },
      { id: 'ai', label: 'AI / LLM (GPT, Claude)', mapsTo: 'ai' },
      { id: 'v0', label: 'v0 / Lovable / Bolt' },
      { id: 'midjourney', label: 'Midjourney / AI-визуал' },
      { id: 'prompts', label: 'Промпт-инжиниринг' },
    ],
  },
  {
    id: 'design',
    label: 'Дизайн и контент',
    skills: [
      { id: 'figma_ai', label: 'Figma / прототипы', mapsTo: 'figma_ai' },
      { id: 'design', label: 'Веб-дизайн / UI', mapsTo: 'design' },
      { id: 'ux_ui', label: 'UX / CTA / конверсия', mapsTo: 'ux_ui' },
      { id: 'adobe', label: 'Adobe Photoshop / Illustrator', mapsTo: 'adobe' },
      { id: 'adobe_xd', label: 'Adobe XD / After Effects' },
      { id: 'canva', label: 'Canva' },
      { id: 'copy', label: 'Тексты / UX-копирайтинг' },
      { id: 'video', label: 'Видео / монтаж для лендингов' },
    ],
  },
  {
    id: 'integrations',
    label: 'Интеграции и CRM',
    skills: [
      { id: 'integrations', label: 'Формы / webhook / API', mapsTo: 'integrations' },
      { id: 'getcourse', label: 'GetCourse / AmoCRM / Salebot', mapsTo: 'getcourse' },
      { id: 'bitrix', label: 'Битрикс24' },
      { id: 'n8n', label: 'n8n / Zapier / Make', mapsTo: 'n8n' },
      { id: 'email_landing', label: 'Email / Mailchimp / рассылки', mapsTo: 'email_landing' },
      { id: 'stripe', label: 'Stripe / оплата на сайте', mapsTo: 'stripe' },
      { id: 'hubspot', label: 'HubSpot' },
      { id: 'airtable', label: 'Airtable / Notion' },
      { id: 'postman', label: 'Postman / тест API' },
    ],
  },
  {
    id: 'analytics',
    label: 'Аналитика и маркетинг',
    skills: [
      { id: 'analytics', label: 'GA4 / GTM / пиксели', mapsTo: 'analytics' },
      { id: 'heatmaps', label: 'Hotjar / Clarity', mapsTo: 'heatmaps' },
      { id: 'yandex_metrika', label: 'Яндекс.Метрика' },
      { id: 'seo', label: 'SEO', mapsTo: 'seo' },
      { id: 'cro', label: 'CRO / A/B-тесты', mapsTo: 'cro' },
      { id: 'marquiz', label: 'Marquiz / Typeform', mapsTo: 'marquiz' },
      { id: 'context_ads', label: 'Контекст / таргет (базово)' },
    ],
  },
  {
    id: 'qa',
    label: 'QA и тесты',
    skills: [
      { id: 'qa', label: 'Ручное QA / приёмка', mapsTo: 'qa' },
      { id: 'autotests', label: 'Автотесты (Playwright / Cypress)', mapsTo: 'autotests' },
      { id: 'jest', label: 'Jest / unit-тесты' },
      { id: 'crossbrowser', label: 'Кроссбраузер / адаптив / моб. приложения' },
    ],
  },
  {
    id: 'backend',
    label: 'Бэкенд и данные',
    skills: [
      { id: 'python', label: 'Python', mapsTo: 'python' },
      { id: 'nodejs', label: 'Node.js', mapsTo: 'nodejs' },
      { id: 'sql_db', label: 'SQL / PostgreSQL / MySQL', mapsTo: 'sql_db' },
      { id: 'supabase', label: 'Supabase / Firebase', mapsTo: 'supabase' },
      { id: 'telegram', label: 'Telegram бот / Mini App', mapsTo: 'telegram' },
      { id: 'csharp_java', label: 'C# / Java (базово)', mapsTo: 'csharp_java' },
      { id: 'rest_api', label: 'REST API (понимание)' },
      { id: 'docker', label: 'Docker (базово)', hint: 'базово + Cursor' },
    ],
  },
  {
    id: 'devops',
    label: 'Git, деплой, инструменты',
    skills: [
      { id: 'git_github', label: 'Git / GitHub', mapsTo: 'git_github' },
      { id: 'vercel', label: 'Vercel / Netlify / деплой', mapsTo: 'vercel' },
      { id: 'ci_cd', label: 'CI/CD (GitHub Actions)' },
      { id: 'terminal', label: 'Терминал / CLI' },
      { id: 'vscode', label: 'VS Code / Cursor workflow' },
      { id: 'jira', label: 'Jira / Trello / таск-трекеры' },
    ],
  },
  {
    id: 'niches',
    label: 'Ниши и e-commerce',
    skills: [
      { id: 'ecommerce', label: 'E-commerce / каталог / корзина', mapsTo: 'ecommerce' },
      { id: 'edtech', label: 'EdTech / FoodTech / онлайн-школы', mapsTo: 'edtech' },
      { id: 'fitness', label: 'Фитнес / коучинг' },
      { id: 'foodtech', label: 'FoodTech / доставка еды' },
    ],
  },
];

export const ALL_SURVEY_SKILLS: SurveySkill[] = SURVEY_CATEGORIES.flatMap((c) => c.skills);

export type SurveyAnswers = Record<string, SelfRating | undefined>;

const STORAGE_KEY = 'job-radar-skill-survey';

export function loadSurveyAnswers(): SurveyAnswers {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as SurveyAnswers;
  } catch {
    /* ignore */
  }
  return {};
}

export function saveSurveyAnswers(answers: SurveyAnswers): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
}

export function countAnswered(answers: SurveyAnswers): number {
  return ALL_SURVEY_SKILLS.filter((s) => answers[s.id]).length;
}

export function formatSurveyReport(answers: SurveyAnswers): string {
  const lines: string[] = ['=== Моя самооценка навыков ===', ''];
  for (const cat of SURVEY_CATEGORIES) {
    const rated = cat.skills.filter((s) => answers[s.id]);
    if (rated.length === 0) continue;
    lines.push(`## ${cat.label}`);
    for (const skill of rated) {
      const r = answers[skill.id]!;
      lines.push(`- ${skill.label}: ${SELF_RATING_LABELS[r]} (${SELF_RATING_HINTS[r]})`);
    }
    lines.push('');
  }
  const unanswered = ALL_SURVEY_SKILLS.filter((s) => !answers[s.id]);
  if (unanswered.length > 0) {
    lines.push(`Не отмечено: ${unanswered.length} из ${ALL_SURVEY_SKILLS.length}`);
  }
  return lines.join('\n');
}

export function ratingToTier(rating: SelfRating): 'core' | 'adjacent' | 'quick' | null {
  if (rating === 'confident') return 'core';
  if (rating === 'with_ai' || rating === 'basic') return 'adjacent';
  if (rating === 'learning') return 'quick';
  return null;
}

/** Демо-профиль для первого знакомства с приложением */
export function seedDemoProfile(): SurveyAnswers {
  const tierToRating: Record<string, SelfRating> = {
    core: 'confident',
    adjacent: 'with_ai',
    quick: 'learning',
  };
  const answers: SurveyAnswers = {};
  for (const skill of ALL_SURVEY_SKILLS) {
    if (!skill.mapsTo) continue;
    const option = SKILL_OPTIONS.find((o) => o.id === skill.mapsTo);
    if (option) answers[skill.id] = tierToRating[option.tier];
  }
  return answers;
}

export function surveyAnswersToSkillTags(answers: SurveyAnswers): SkillTag[] {
  const tags = new Set<SkillTag>();
  for (const skill of ALL_SURVEY_SKILLS) {
    const r = answers[skill.id];
    if (!r || r === 'none') continue;
    if (skill.mapsTo) tags.add(skill.mapsTo);
  }
  return [...tags];
}
