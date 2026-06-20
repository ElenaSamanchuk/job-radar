/** Убирает HTML-разметку из текста API */
export function stripHtml(text: string): string {
  return text
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#\d+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Теги вакансии без HTML и мусора из описаний */
export function sanitizeJobTags(raw: unknown[]): string[] {
  const seen = new Set<string>();
  const tags: string[] = [];

  for (const item of raw) {
    let tag = stripHtml(String(item ?? ''));
    if (!tag || tag.length > 48) continue;
    if (/[<>{}]/.test(tag)) continue;
    if (/^(class|style|script|div|span|html|body)\b/i.test(tag)) continue;
    if (/^\W+$/.test(tag)) continue;

    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    tags.push(tag);
  }

  return tags;
}

export function sanitizeJobDescription(text: string | undefined, maxLen = 500): string | undefined {
  if (!text) return undefined;
  const clean = stripHtml(text);
  if (!clean) return undefined;
  return clean.length > maxLen ? `${clean.slice(0, maxLen)}…` : clean;
}
