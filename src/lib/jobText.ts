/** Убирает HTML-разметку из текста API */
export function stripHtml(text: string): string {
  return text
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|div|li|h[1-6]|tr|td|th)>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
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

export function sanitizePlainText(text: string | undefined): string | undefined {
  if (!text) return undefined;
  const clean = stripHtml(text);
  return clean || undefined;
}
