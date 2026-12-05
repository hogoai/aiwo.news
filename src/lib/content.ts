import { getCollection } from 'astro:content';
import { tagSlug, TOOL_CATEGORIES } from '../consts';

export async function getArticles(kind?: string) {
  const all = await getCollection(
    'news',
    ({ data }) => !data.draft && (!kind || data.kind === kind),
  );
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Tool URLs are /tools/<file name>/ and category pages /tools/<category>/, so both share one namespace.
// The build fails if a file name breaks the URL rules (see docs/tool-template.md).
const TOOL_SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const RESERVED_TOOL_SLUGS = new Set<string>([...TOOL_CATEGORIES, 'category', 'compare', 'alternatives', 'page', 'new', 'all']);

export async function getTools() {
  const all = await getCollection('tools', ({ data }) => !data.draft);
  for (const t of all) {
    if (!TOOL_SLUG.test(t.id))
      throw new Error(`Tool file name "${t.id}" is not a valid URL slug: use lower-case letters, digits and single hyphens (e.g. github-copilot.md).`);
    if (RESERVED_TOOL_SLUGS.has(t.id))
      throw new Error(`Tool file name "${t.id}" clashes with a category or reserved page under /tools/. Use the brand name with a qualifier, e.g. "${t.id}-ai".`);
  }
  return all.sort((a, b) => a.data.name.localeCompare(b.data.name));
}

/** All tags across articles and tools: slug → { name, count } */
export async function getAllTags() {
  const [articles, tools] = await Promise.all([getArticles(), getTools()]);
  const map = new Map<string, { name: string; count: number }>();
  for (const t of [...articles.flatMap((a) => a.data.tags), ...tools.flatMap((t) => t.data.tags)]) {
    const slug = tagSlug(t);
    const cur = map.get(slug);
    if (cur) cur.count++;
    else map.set(slug, { name: t, count: 1 });
  }
  return map;
}
