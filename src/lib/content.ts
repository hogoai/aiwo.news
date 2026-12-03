import { getCollection } from 'astro:content';
import { tagSlug } from '../consts';

export async function getArticles(kind?: string) {
  const all = await getCollection(
    'news',
    ({ data }) => !data.draft && (!kind || data.kind === kind),
  );
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getTools() {
  const all = await getCollection('tools', ({ data }) => !data.draft);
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
