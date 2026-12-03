import type { CollectionEntry } from 'astro:content';
import { tagSlug } from '../consts';
import { domainOf } from './logo';

type Article = CollectionEntry<'news'>;
type Tool = CollectionEntry<'tools'>;

const DAY = 86_400_000;
const recency = (a: Article) => Math.max(0, 30 - (Date.now() - a.data.date.valueOf()) / DAY) / 30; // 0..1, newer = higher

/** Related articles for an article: shared tools, tags, company, then region/category, newer first. */
export function relatedArticles(current: Article, all: Article[], limit = 3): Article[] {
  const tags = new Set(current.data.tags.map(tagSlug));
  return all
    .filter((a) => a.id !== current.id)
    .map((a) => {
      let s = 0;
      s += a.data.tools.filter((t) => current.data.tools.includes(t)).length * 5;
      s += a.data.tags.filter((t) => tags.has(tagSlug(t))).length * 3;
      if (current.data.logoDomain && a.data.logoDomain === current.data.logoDomain) s += 4;
      if (a.data.region === current.data.region) s += 1.5;
      if (a.data.category === current.data.category) s += 1.5;
      s += recency(a);
      return { a, s };
    })
    .sort((x, y) => y.s - x.s || y.a.data.date.valueOf() - x.a.data.date.valueOf())
    .slice(0, limit)
    .map((x) => x.a);
}

/** News about a tool: articles linking it, then shared company/tags, then same region & topic. */
export function articlesForTool(tool: Tool, all: Article[], limit = 6): Article[] {
  const d = tool.data;
  const domain = d.logoDomain ?? domainOf(d.website);
  const tags = new Set([...d.tags, d.company, d.name].map(tagSlug));
  const scored = all.map((a) => {
    let s = 0;
    if (a.data.tools.includes(tool.id)) s += 10;
    if (domain && a.data.logoDomain && (a.data.logoDomain === domain || domain.endsWith(`.${a.data.logoDomain}`))) s += 6;
    s += a.data.tags.filter((t) => tags.has(tagSlug(t))).length * 3;
    const text = `${a.data.title} ${a.data.description}`.toLowerCase();
    if (text.includes(d.name.toLowerCase()) || text.includes(d.company.toLowerCase())) s += 4;
    if (a.data.region === d.region) s += 1;
    s += recency(a);
    return { a, s };
  });
  const strong = scored.filter((x) => x.s >= 3).sort((x, y) => y.s - x.s);
  // Fill up with the latest news from the same region so the section is never empty
  const fill = scored.filter((x) => x.s < 3 && x.a.data.region === d.region).sort((x, y) => y.a.data.date.valueOf() - x.a.data.date.valueOf());
  return [...strong, ...fill].slice(0, limit).map((x) => x.a);
}
