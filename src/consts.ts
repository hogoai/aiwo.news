export const SITE = {
  title: 'aiwo.news',
  url: 'https://aiwo.news',
  email: 'hello@aiwo.news',
  tagline: 'AI World News',
  description:
    'AI World News and AI tools from Europe, the US & China — in English. News, analysis and an AI tools directory.',
};

// Article types: regular news, product launches, hands-on reviews, weekly roundups
export const KINDS = ['news', 'launch', 'review', 'weekly'] as const;

// News topics
export const CATEGORIES = [
  'models',
  'products',
  'robotics', // robots, embodied and physical AI
  'industry', // industrial AI, AI in manufacturing and engineering
  'compute', // chips, data centres, AI infrastructure
  'funding',
  'policy',
  'research',
] as const;

// Editorial focus per region (see EDITORIAL.md). Shown on the homepage and region pages.
export const REGION_FOCUS: Record<string, { name: string; focus: string; intro: string }> = {
  europe: {
    name: 'Europe',
    focus: 'Industrial AI, physical AI, AI regulation and tech start-ups.',
    intro: 'Europe’s AI story: industrial and physical AI, AI regulation such as the EU AI Act, and the start-ups behind them.',
  },
  us: {
    name: 'United States',
    focus: 'Frontier models, compute, AI investment and technical innovation.',
    intro: 'The US AI industry: frontier models, compute and chips, AI investment and technical breakthroughs.',
  },
  china: {
    name: 'China',
    focus: 'Large models, robotics, AI applications and industry development.',
    intro: 'China’s AI companies in English: large models, robotics, AI applications and how the industry is developing.',
  },
  global: {
    name: 'Global',
    focus: 'AI tools, product launches and technology trends.',
    intro: 'Cross-border coverage: AI tools, product launches, technology trends and our weekly roundup.',
  },
};

// Regions ("global" for cross-region pieces such as weekly roundups)
export const REGIONS = ['europe', 'us', 'china', 'global'] as const; // display order: Europe first (we are based in Germany)

// Tool directory
export const TOOL_CATEGORIES = [
  'chat',
  'video',
  'image',
  'audio',
  'writing',
  'coding',
  'productivity',
  'education',
] as const;
export const PRICING = ['free', 'freemium', 'paid'] as const;
export const PLATFORMS = ['web', 'mac', 'windows', 'ios', 'android', 'api'] as const;

const LABELS: Record<string, string> = {
  news: 'News',
  review: 'Review',
  weekly: 'Weekly',
  models: 'Models',
  products: 'Products',
  robotics: 'Robotics',
  industry: 'Industrial AI',
  compute: 'Compute & Chips',
  launch: 'Product Launch',
  funding: 'Funding',
  policy: 'Policy',
  research: 'Research',
  china: 'China',
  europe: 'Europe',
  us: 'US',
  global: 'Global',
  chat: 'Chat & Assistants',
  video: 'Video',
  image: 'Image',
  audio: 'Audio',
  writing: 'Writing',
  coding: 'Coding',
  productivity: 'Productivity',
  education: 'Education',
  free: 'Free',
  freemium: 'Freemium',
  paid: 'Paid',
  web: 'Web',
  mac: 'Mac',
  windows: 'Windows',
  ios: 'iOS',
  android: 'Android',
  api: 'API',
};

export const label = (key: string) => LABELS[key] ?? key;

// "30 Nov – 4 Dec 2026" (same month: "7 – 11 Dec 2026"); used for weekly issues
export const formatRange = (start: Date, end: Date) => {
  const o = (opts: Intl.DateTimeFormatOptions) => ({ ...opts, timeZone: 'UTC' });
  const sameMonth = start.getUTCMonth() === end.getUTCMonth() && start.getUTCFullYear() === end.getUTCFullYear();
  const first = start.toLocaleDateString('en-GB', o(sameMonth ? { day: 'numeric' } : { day: 'numeric', month: 'short' }));
  return `${first} – ${end.toLocaleDateString('en-GB', o({ day: 'numeric', month: 'short', year: 'numeric' }))}`;
};

export const tagSlug = (tag: string) =>
  tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
