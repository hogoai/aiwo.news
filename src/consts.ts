export const SITE = {
  title: 'aiwo.news',
  url: 'https://aiwo.news',
  email: 'hello@aiwo.news',
  tagline: 'AI World News',
  description:
    'AI World News and AI tools from Europe, the US & China — in English. News, analysis and an AI tools directory.',
};

// Article types: regular news, product launches, hands-on reviews, weekly roundups
export const KINDS = ['news', 'launch', 'review', 'weekly', 'technology'] as const;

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
  'chat', // general AI assistants and chatbots
  'search', // AI search engines and answer engines
  'agents', // AI agents, agent platforms and workflow automation
  'productivity', // office, meetings, notes, presentations
  'writing', // writing, translation, legal and document drafting
  'image', // image generation, editing and design
  'video', // video generation and editing, avatars
  'audio', // voice, speech, music
  'coding', // coding assistants, app builders, developer platforms
  'data-training', // AI data collection, human feedback and expert training services
  'infrastructure', // AI compute, model hosting and routing infrastructure
  'education', // learning and research assistants
  'marketing', // marketing, SEO, sales and customer service
  'industries', // AI for specific industries: healthcare, legal, finance, industrial
] as const;

// Sub-categories per tool category: URL /tools/<category>/<id>/. Optional per tool; a category's
// sub-category navigation appears once at least two of its sub-categories are in use.
export type ToolSubcategory = { id: string; label: string; intro: string };
export const TOOL_SUBCATEGORIES: Record<(typeof TOOL_CATEGORIES)[number], ToolSubcategory[]> = {
  chat: [
    { id: 'ai-assistants', label: 'AI assistants', intro: 'General AI assistants from the companies that build their own frontier models.' },
    { id: 'multi-model-chat', label: 'Multi-model chat', intro: 'Chat apps that give access to models from several AI labs in one place.' },
  ],
  search: [
    { id: 'answer-engines', label: 'Answer engines', intro: 'Search engines that answer questions directly, with links to their sources.' },
    { id: 'search-apis', label: 'Search APIs for AI', intro: 'Web search APIs that give AI agents and apps fresh, citable results.' },
  ],
  agents: [
    { id: 'general-agents', label: 'General-purpose agents', intro: 'Agents that take a goal and carry out research, documents, slides or code on their own.' },
    { id: 'agent-platforms', label: 'Agent platforms', intro: 'Platforms for companies to build, connect and govern their own AI agents.' },
    { id: 'workflow-automation', label: 'Workflow automation', intro: 'Tools that connect apps and run automated workflows with AI steps.' },
  ],
  productivity: [
    { id: 'meeting-notes', label: 'Meeting notes', intro: 'AI note-takers that record, transcribe and summarise meetings.' },
    { id: 'presentations', label: 'Presentations', intro: 'Tools that create slide decks and visual documents from a prompt.' },
    { id: 'office-suites', label: 'Office suites', intro: 'AI assistants built into office software, documents and workspaces.' },
    { id: 'email-and-desktop', label: 'Email & desktop', intro: 'AI that sorts email, drafts replies or speeds up work on the desktop.' },
  ],
  writing: [
    { id: 'writing-assistants', label: 'Writing assistants', intro: 'Tools that draft, edit and improve text.' },
    { id: 'translation', label: 'Translation', intro: 'AI translation for text, documents and speech.' },
  ],
  image: [
    { id: 'image-generators', label: 'Image generators', intro: 'Text-to-image models and apps, from open weights to closed services.' },
    { id: 'design', label: 'Design', intro: 'Design tools with AI for graphics, brand assets and marketing visuals.' },
    { id: 'photo-editing', label: 'Photo editing', intro: 'AI photo editors for product shots, portraits and background removal.' },
  ],
  video: [
    { id: 'video-generators', label: 'Video generators', intro: 'Text-to-video and image-to-video models.' },
    { id: 'ai-avatars', label: 'AI avatars', intro: 'Presenter videos with AI avatars and voices, for training and marketing.' },
    { id: 'video-editing', label: 'Video editing', intro: 'Video editors that use AI for cutting, subtitles and clean-up.' },
  ],
  audio: [
    { id: 'voice-generation', label: 'Voice generation', intro: 'Text-to-speech, voice cloning and AI-produced audio content.' },
    { id: 'music', label: 'Music', intro: 'AI music generators that write and produce songs.' },
    { id: 'speech-recognition', label: 'Speech recognition', intro: 'Speech-to-text engines and transcription APIs.' },
  ],
  coding: [
    { id: 'ai-editors', label: 'AI code editors', intro: 'Code editors built around AI, with agents inside the IDE.' },
    { id: 'code-assistants', label: 'Code assistants', intro: 'Assistants that plug into existing editors for completion, chat and reviews.' },
    { id: 'coding-agents', label: 'Coding agents', intro: 'Agents that take on programming tasks in the terminal or the cloud and return finished changes.' },
    { id: 'app-builders', label: 'App builders', intro: 'Tools that build web apps from a description, for people who do not want to write code.' },
    { id: 'developer-platforms', label: 'Developer platforms', intro: 'Platforms for finding, hosting and running AI models.' },
  ],
  'data-training': [
    { id: 'data-annotation', label: 'Data collection & annotation', intro: 'Services that collect, label and curate datasets for AI model development.' },
    { id: 'human-feedback', label: 'Human feedback & evaluation', intro: 'Research panels and evaluation services that provide human judgments, preference data and model feedback.' },
    { id: 'expert-workforce', label: 'Expert AI workforce', intro: 'Platforms that recruit domain specialists and technical contributors for AI training and evaluation.' },
  ],
  infrastructure: [
    { id: 'model-inference', label: 'Model inference & hosting', intro: 'Managed platforms for hosting AI models and serving production inference APIs.' },
    { id: 'ai-compute', label: 'AI compute & deployment', intro: 'Cloud and specialized compute platforms for deploying and scaling AI workloads.' },
    { id: 'model-routing', label: 'Model APIs & routing', intro: 'Unified APIs and gateways that route requests across AI model providers.' },
  ],
  education: [
    { id: 'research-assistants', label: 'Research assistants', intro: 'AI that finds, reads and summarises scientific papers.' },
    { id: 'ai-notebooks', label: 'AI notebooks', intro: 'Notebooks that answer questions from your own documents and sources.' },
    { id: 'ai-tutors', label: 'AI tutors & learning apps', intro: 'Apps that teach languages, school subjects and exam skills with an AI tutor.' },
  ],
  marketing: [
    { id: 'content-and-seo', label: 'Content & SEO', intro: 'AI for marketing copy, SEO and visibility in AI search engines.' },
    { id: 'campaigns', label: 'Email & campaigns', intro: 'Email, SMS and multichannel campaign tools with AI built in.' },
    { id: 'sales', label: 'Sales & CRM', intro: 'AI agents and data tools for prospecting, lead research and CRM work.' },
    { id: 'customer-service', label: 'Customer service agents', intro: 'Voice and chat agents for contact centres and customer support.' },
    { id: 'ecommerce', label: 'E-commerce & sourcing', intro: 'AI agents for online sellers, from product research to supplier sourcing.' },
  ],
  industries: [
    { id: 'healthcare', label: 'Healthcare AI', intro: 'AI for clinicians and patients: medical scribes, evidence search and health assistants.' },
    { id: 'legal', label: 'Legal AI', intro: 'AI for legal research, document review and contract drafting.' },
    { id: 'finance', label: 'Finance AI', intro: 'AI research and analysis tools for investors, banks and financial institutions.' },
    { id: 'industrial', label: 'Industrial AI', intro: 'AI for engineering, manufacturing and industrial operations.' },
  ],
};

// Sub-categories that moved to another category (old URL → new URL, served as redirect pages).
export const MOVED_TOOL_SUBCATEGORIES = [
  { from: { category: 'agents', sub: 'customer-service' }, to: { category: 'marketing', sub: 'customer-service' } },
  { from: { category: 'writing', sub: 'legal' }, to: { category: 'industries', sub: 'legal' } },
] as const;

// Directory navigation: short intro and an icon (24×24 stroke path) per tool category.
export const TOOL_CATEGORY_INFO: Record<(typeof TOOL_CATEGORIES)[number], { intro: string; icon: string }> = {
  chat: { intro: 'General AI assistants and chatbots from the leading model makers in the US, Europe and China.', icon: 'M4 5h16v11H9l-5 4z M8 9.5h8 M8 12.5h5' },
  search: { intro: 'AI search engines that answer questions with cited sources instead of a list of links.', icon: 'M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13z M15.5 15.5 20 20' },
  agents: { intro: 'AI agents and automation platforms that carry out multi-step tasks, from research to workflows.', icon: 'M7 8h10v9H7z M12 4v4 M9.5 12h.01 M14.5 12h.01 M4 12v2 M20 12v2 M10 20h4' },
  productivity: { intro: 'AI for everyday office work: meetings and notes, documents, presentations and email.', icon: 'M5 4h14v16H5z M8.5 8h7 M8.5 12h7 M8.5 16h4' },
  writing: { intro: 'Writing assistants, editors and AI translation.', icon: 'M4 20l4-1 10-10-3-3L5 16z M13.5 7.5l3 3' },
  image: { intro: 'Image generators and AI photo and design editors, from open models to professional suites.', icon: 'M4 5h16v14H4z M4 16l5-5 4 4 2-2 5 5 M15.5 9h.01' },
  video: { intro: 'Text-to-video and image-to-video generators, AI video editors and avatar presenters.', icon: 'M4 6h12v12H4z M16 10l4-2.5v9L16 14' },
  audio: { intro: 'AI voices, speech recognition and music generation.', icon: 'M9 18V6l10-2v12 M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z M19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z' },
  coding: { intro: 'Coding assistants, AI-native editors, app builders and platforms for developers.', icon: 'M8.5 8 4.5 12l4 4 M15.5 8l4 4-4 4 M13.5 5l-3 14' },
  'data-training': { intro: 'AI data, human feedback and expert services that help teams train and evaluate models.', icon: 'M5 4h14v16H5z M8 8h8 M8 12h8 M8 16h5' },
  infrastructure: { intro: 'Compute, hosted inference, model-serving platforms and unified APIs for running AI workloads.', icon: 'M4 5h16v5H4z M4 14h16v5H4z M8 7.5h.01 M8 16.5h.01 M12 7.5h4 M12 16.5h4' },
  education: { intro: 'Assistants for learning and research that work from your own sources.', icon: 'M3 9l9-4 9 4-9 4z M7 11v4.5c0 1.5 2.2 2.5 5 2.5s5-1 5-2.5V11 M21 9v5' },
  marketing: { intro: 'AI for marketing, SEO, sales and customer service, from content tools to sales and support agents.', icon: 'M4 10v4h3l6 4V6L7 10z M16.5 9a4 4 0 0 1 0 6 M19 6.5a7.5 7.5 0 0 1 0 11' },
  industries: { intro: 'AI built for specific industries: healthcare, legal, finance and industrial engineering.', icon: 'M3 20h18 M5 20V10l5 3V10l5 3V6h4v14 M8 16h1 M12 16h1 M16 16h1' },
};
export const PRICING = ['free', 'freemium', 'paid'] as const;
export const PLATFORMS = ['web', 'mac', 'windows', 'ios', 'android', 'api'] as const;

const LABELS: Record<string, string> = {
  news: 'News',
  technology: 'Technology',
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
  search: 'AI Search',
  agents: 'Agents & Automation',
  productivity: 'Office & Productivity',
  writing: 'Writing & Translation',
  image: 'Image & Design',
  video: 'Video',
  audio: 'Voice & Audio',
  coding: 'Coding',
  'data-training': 'AI Data & Training',
  infrastructure: 'AI Infrastructure',
  education: 'Learning & Research',
  marketing: 'Marketing & Sales',
  industries: 'Industry AI',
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

// Trade fairs page (/trade-fairs/, linked in the footer). Entries live in src/content/fairs/.
export const FAIRS = {
  lead: 'The key AI conferences and trade fairs in Europe, the US, China and beyond, with dates, venues and our coverage.',
  partnerPitch:
    'Organising an AI conference or trade fair? We work with organisers as a media partner: English-language previews and on-site reporting, event listings, banners and newsletter features that reach AI companies and buyers in Europe, the US and China — including Chinese companies looking abroad.',
};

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
