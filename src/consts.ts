export const SITE = {
  title: 'aiwo.news',
  tagline: 'AI from China, Europe & the US — in English',
  description:
    'English-language news, analysis and tool guides on the AI industry in China, Europe and the United States.',
};

// Article types: regular news, hands-on reviews, weekly roundups
export const KINDS = ['news', 'review', 'weekly'] as const;

// News topics
export const CATEGORIES = ['models', 'products', 'funding', 'policy', 'research'] as const;

// Regions ("global" for cross-region pieces such as weekly roundups)
export const REGIONS = ['china', 'europe', 'us', 'global'] as const;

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

export const tagSlug = (tag: string) =>
  tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
