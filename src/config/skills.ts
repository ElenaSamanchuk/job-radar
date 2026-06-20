import type { SkillTag } from '../types';

export type SkillTier = 'core' | 'adjacent' | 'quick';

export interface SkillOption {
  id: SkillTag;
  label: string;
  tier: SkillTier;
  keywords: string[];
  hint?: string;
}

export const SKILL_TIER_LABELS: Record<SkillTier, string> = {
  core: 'Умею',
  adjacent: 'Рядом / частично',
  quick: 'Быстро освою',
};

/** Навыки: ядро портфолио + смежные + быстро осваиваемые */
export const SKILL_OPTIONS: SkillOption[] = [
  // —— Умею ——
  { id: 'tilda', label: 'Tilda', tier: 'core', keywords: ['tilda', 'тильда'] },
  {
    id: 'tilda_zero',
    label: 'Tilda Zero Block',
    tier: 'core',
    keywords: ['zero block', 'zero-block', 'zeroblock', 'zero блок'],
  },
  {
    id: 'html_css_js',
    label: 'HTML / CSS / JS',
    tier: 'core',
    keywords: ['html', 'css', 'javascript', 'frontend', 'верстальщик', 'js'],
  },
  {
    id: 'landing',
    label: 'Лендинги',
    tier: 'core',
    keywords: ['landing', 'лендинг', 'landing page', 'посадочн'],
  },
  {
    id: 'funnels',
    label: 'Воронки / квизы',
    tier: 'core',
    keywords: ['funnel', 'воронк', 'quiz', 'квиз', 'gamif', 'геймиф'],
  },
  {
    id: 'no_code',
    label: 'No-code / low-code',
    tier: 'core',
    keywords: ['no-code', 'no code', 'low-code', 'конструктор', 'nocode'],
  },
  {
    id: 'ux_ui',
    label: 'UX / UI / CTA',
    tier: 'core',
    keywords: ['ux', 'ui', 'cta', 'конверси', 'conversion', 'юзабил'],
  },
  {
    id: 'integrations',
    label: 'Формы / CRM / API',
    tier: 'core',
    keywords: ['crm', 'интеграц', 'form', 'форм', 'api', 'webhook', 'битрикс'],
  },
  {
    id: 'ecommerce',
    label: 'E-commerce / каталог',
    tier: 'core',
    keywords: ['e-commerce', 'ecommerce', 'каталог', 'корзин', 'shop', 'магазин'],
  },
  {
    id: 'animation',
    label: 'Анимация / механики',
    tier: 'core',
    keywords: ['анимац', 'animation', 'механик', 'слайдер', 'таймер', 'калькулятор'],
  },
  {
    id: 'qa',
    label: 'QA / приёмка',
    tier: 'core',
    keywords: ['qa', 'тестирован', 'приёмк', 'кроссбраузер', 'баг', 'мобильн', 'mobile app'],
  },
  {
    id: 'cro',
    label: 'CRO / A/B',
    tier: 'core',
    keywords: ['a/b', 'ab test', 'cro', 'гипотез', 'метрик', 'kpi'],
  },
  {
    id: 'vibecoder',
    label: 'Vibe coding',
    tier: 'core',
    keywords: ['vibe coder', 'vibecoder', 'vibe coding', 'вайбкодер'],
    hint: 'сборка с AI: Cursor, полный цикл',
  },
  {
    id: 'taplink',
    label: 'Taplink / мультиссылка',
    tier: 'core',
    keywords: ['taplink', 'linktree', 'мультиссыл'],
    hint: 'Popovichfit, Kochfit и др.',
  },
  {
    id: 'figma_ai',
    label: 'Figma / прототип',
    tier: 'core',
    keywords: ['figma', 'прототип', 'autolayout', 'макет'],
    hint: 'простые прототипы и макеты',
  },
  {
    id: 'design',
    label: 'Веб-дизайн',
    tier: 'core',
    keywords: ['designer', 'дизайнер', 'web design', 'графическ'],
    hint: 'Figma + Adobe + сборка в Tilda',
  },
  {
    id: 'seo',
    label: 'SEO',
    tier: 'core',
    keywords: ['seo', 'поисков', 'мета-тег', 'индексац'],
    hint: 'базовое: мета, структура, кейсы',
  },
  {
    id: 'analytics',
    label: 'Аналитика / пиксели',
    tier: 'core',
    keywords: ['analytics', 'аналитик', 'pixel', 'пиксел', 'метрика', 'ga4', 'gtm', 'яндекс'],
    hint: 'GA4, GTM, Яндекс.Метрика',
  },

  // —— Рядом / частично ——
  {
    id: 'autotests',
    label: 'Автотесты',
    tier: 'adjacent',
    keywords: ['playwright', 'cypress', 'selenium', 'autotest', 'e2e'],
    hint: 'пишу с AI (Cursor) + ручной QA',
  },
  {
    id: 'cursor_tools',
    label: 'Cursor / v0 / Lovable',
    tier: 'adjacent',
    keywords: ['cursor', 'v0', 'lovable', 'bolt', 'replit agent'],
    hint: 'ежедневно в работе',
  },
  {
    id: 'ai',
    label: 'AI / LLM',
    tier: 'adjacent',
    keywords: ['ai', 'artificial intelligence', 'llm', 'gpt', 'claude', 'нейросет'],
    hint: 'код, тесты, прототипы — в проде',
  },
  {
    id: 'react',
    label: 'React / Next.js',
    tier: 'adjacent',
    keywords: ['react', 'next.js', 'nextjs'],
    hint: 'собираю с AI (Cursor)',
  },
  {
    id: 'webflow',
    label: 'Webflow',
    tier: 'adjacent',
    keywords: ['webflow'],
    hint: 'логика как Tilda Zero',
  },
  {
    id: 'wordpress',
    label: 'WordPress / Elementor',
    tier: 'adjacent',
    keywords: ['wordpress', 'elementor', 'wp'],
    hint: 'использовала Elementor',
  },
  {
    id: 'edtech',
    label: 'EdTech / FoodTech',
    tier: 'adjacent',
    keywords: ['edtech', 'foodtech', 'онлайн-школ', 'курс', 'марафон'],
    hint: 'ниши из портфолио',
  },
  {
    id: 'email_landing',
    label: 'Email / рассылки',
    tier: 'adjacent',
    keywords: ['email', 'рассыл', 'newsletter', 'mailchimp'],
  },
  {
    id: 'tailwind',
    label: 'Tailwind CSS',
    tier: 'adjacent',
    keywords: ['tailwind', 'tailwindcss', 'utility-first'],
    hint: 'в Cursor, поверх HTML/CSS',
  },
  {
    id: 'git_github',
    label: 'Git / GitHub',
    tier: 'adjacent',
    keywords: ['git', 'github', 'gitlab', 'version control', 'репозитор'],
    hint: 'Cursor + интерфейс GitHub + команды git',
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    tier: 'adjacent',
    keywords: ['typescript', 'ts', 'type-safe'],
    hint: 'пишу в Cursor',
  },
  {
    id: 'vercel',
    label: 'Vercel / деплой',
    tier: 'adjacent',
    keywords: ['vercel', 'netlify', 'deploy', 'деплой', 'ci/cd'],
    hint: 'деплой из GitHub через Cursor',
  },
  {
    id: 'telegram',
    label: 'Telegram бот / Mini App',
    tier: 'adjacent',
    keywords: ['telegram bot', 'telegram mini app', 'телеграм бот', 'mini app', 'telegraf'],
    hint: 'Cursor + Python / Node.js',
  },
  {
    id: 'python',
    label: 'Python',
    tier: 'adjacent',
    keywords: ['python', 'питон', 'django', 'fastapi'],
    hint: 'базово сама + боты в Cursor',
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    tier: 'adjacent',
    keywords: ['node.js', 'nodejs', 'node', 'express', 'npm'],
    hint: 'боты, скрипты, Mini App',
  },
  {
    id: 'sql_db',
    label: 'SQL / базы данных',
    tier: 'adjacent',
    keywords: ['sql', 'postgres', 'postgresql', 'mysql', 'database', 'база данных', 'бд'],
    hint: 'базовые запросы сама + Cursor',
  },
  {
    id: 'supabase',
    label: 'Supabase / Firebase',
    tier: 'adjacent',
    keywords: ['supabase', 'firebase', 'backend as a service', 'baas'],
    hint: 'рядом с SQL, бэкенд для vibe-проектов',
  },
  {
    id: 'csharp_java',
    label: 'C# / Java (базово)',
    tier: 'adjacent',
    keywords: ['c#', 'csharp', '.net', 'java', 'spring'],
    hint: 'базово + Cursor',
  },
  {
    id: 'adobe',
    label: 'Adobe (PS / Ai)',
    tier: 'adjacent',
    keywords: ['adobe', 'photoshop', 'illustrator', 'indesign', 'after effects'],
    hint: 'ветка Adobe, графика для лендингов',
  },
  {
    id: 'shopify',
    label: 'Shopify',
    tier: 'adjacent',
    keywords: ['shopify', 'liquid', 'shopify theme'],
    hint: 'e-commerce + кастомный код, как Tilda-магазин',
  },
  {
    id: 'gsap',
    label: 'GSAP / ScrollTrigger',
    tier: 'adjacent',
    keywords: ['gsap', 'scrolltrigger', 'greensock'],
    hint: 'следующий уровень после CSS-анимаций в Zero Block',
  },
  {
    id: 'getcourse',
    label: 'Salebot / GetCourse',
    tier: 'adjacent',
    keywords: ['getcourse', 'геткурс', 'amocrm', 'амо', 'salebot', 'сейлбот'],
    hint: 'Salebot, интеграции EdTech/FoodTech',
  },
  {
    id: 'marquiz',
    label: 'Marquiz / квиз-конструктор',
    tier: 'adjacent',
    keywords: ['marquiz', 'outgrow', 'typeform', 'квиз-конструктор'],
    hint: 'как свои квизы, но SaaS-форма',
  },
  {
    id: 'heatmaps',
    label: 'Hotjar / Clarity',
    tier: 'adjacent',
    keywords: ['hotjar', 'clarity', 'heatmap', 'session recording', 'теплов'],
    hint: 'UX-аналитика поверх GA/GTM',
  },

  // —— Быстро освою ——
  {
    id: 'framer',
    label: 'Framer',
    tier: 'quick',
    keywords: ['framer'],
    hint: 'как Tilda + анимации',
  },
  {
    id: 'craftum',
    label: 'Craftum / Flexbe',
    tier: 'quick',
    keywords: ['craftum', 'flexbe', 'readymag'],
    hint: 'другие конструкторы',
  },
  {
    id: 'n8n',
    label: 'n8n / автоматизация',
    tier: 'quick',
    keywords: ['n8n', 'make.com', 'zapier', 'автоматизац'],
    hint: 'рядом с интеграциями',
  },
  {
    id: 'stripe',
    label: 'Stripe / оплата',
    tier: 'adjacent',
    keywords: ['stripe', 'payment', 'checkout', 'платёж', 'оплат'],
    hint: 'виджеты оплаты на лендингах',
  },
  {
    id: 'bubble',
    label: 'Bubble.io',
    tier: 'quick',
    keywords: ['bubble.io', 'bubble', 'no-code app'],
    hint: 'no-code приложения, не только страницы',
  },
];

export const DEFAULT_SKILL_TAGS: SkillTag[] = SKILL_OPTIONS.filter(
  (s) => s.tier === 'core' || s.tier === 'adjacent',
).map((s) => s.id);

export function skillsByTier(tier: SkillTier): SkillOption[] {
  return SKILL_OPTIONS.filter((s) => s.tier === tier);
}

export function getSkillOption(id: SkillTag): SkillOption | undefined {
  return SKILL_OPTIONS.find((s) => s.id === id);
}

/** Уровень для матчинга с портфолио */
export function tierToPortfolioLevel(tier: SkillTier): 'strong' | 'partial' | 'quick_learn' {
  if (tier === 'core') return 'strong';
  if (tier === 'adjacent') return 'partial';
  return 'quick_learn';
}
