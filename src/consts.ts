// Hero copy (Marketing, final 2026-12-14). Single strings so a follow-up PR can swap them in one place.
export const HERO_HEADLINE = 'Your fractional CTO, without the full-time hire.';
export const HERO_SUBHEAD = 'I find where your business is losing time and money, then fix the biggest leaks with AI and simple software, so you spend less and make more.';
export const SITE_TITLE = `Bitsof | ${HERO_HEADLINE}`;
export const SITE_DESCRIPTION = HERO_SUBHEAD;
export const SITE_URL = 'https://www.bitsof.work';
export const CONTACT_EMAIL = 'jeffo@jeffo.io';
// "Email me" button target. Opens the contact email.
export const EMAIL_LINK = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Email me')}`;
export const LINKEDIN_URL = 'https://www.linkedin.com/in/jeffery-do';

// Photo of Jeff (his X profile photo, 400x400 is the largest X serves), at public/images/jeff.jpg.
export const JEFF_PHOTO: string | null = '/images/jeff.jpg';

// Stripe Payment Links. TODO(Jeff): create these in the Stripe dashboard and paste the URLs here.
// While empty, the buttons fall back to the contact email (see offerHref in index.astro).
export const STRIPE_LINK_REVIEW = ''; // Tech Review, $1,500 one-time
export const STRIPE_LINK_COACHING = ''; // Build-it-yourself coaching, $2,000

// "What I've built" row in Why me. Add an item by appending an entry.
// logo: file under public/built/ (each site's own favicon/app icon). null = text monogram (see `mono`).
// url: null = shown without a link. Source list: jeffo.io Projects (+ its pre-2026-12-14 showcase for MIA and Cali Rice Valley).
export const BUILT_ITEMS: { name: string; desc: string; url: string | null; logo: string | null; mono?: string; onWhite?: boolean }[] = [
	{ name: 'YapSpan', desc: 'A longevity app. A short quiz estimates how long you\'ll live and shows which habit adds the most years.', url: 'https://yapspan.com', logo: '/built/yapspan.png' },
	{ name: 'YapLearn', desc: 'An app that helps you learn any language using AI.', url: 'https://yaplearn.xyz', logo: '/built/yaplearn.png' },
	{ name: 'YapDo', desc: 'An AI voice to-do list. You talk through everything on your plate and it helps you decide what to do next.', url: 'https://yapdo.xyz', logo: '/built/yapdo.png' },
	{ name: 'DoMore', desc: 'A screen-time blocker that works like a game. You earn your scrolling minutes by walking.', url: 'https://domore.yapdo.xyz', logo: '/built/domore.png' },
	{ name: 'Made in America Container', desc: 'A plastic container maker and distributor for food service, retail and industrial customers.', url: 'https://miacontainers.com', logo: '/built/mia.svg', onWhite: true },
	{ name: 'Cali Rice Valley', desc: 'Makes fresh wide rice noodles for restaurants and retailers.', url: null, logo: null, mono: 'CR' },
];

// Results section stats. PROJECTS_SHIPPED counts only real shipped products (the 6 in BUILT_ITEMS), not forks, classwork or empty repos.
// USERS_IMPACTED: PostHog project 464391, all-time unique people (3,794 raw) minus localhost/preview hosts, internal emails,
// Linux/headless and Bay Area anonymous traffic = 1,909, rounded down to a conservative 1,500. Re-check before raising it.
export const PROJECTS_SHIPPED = '6+';
export const USERS_IMPACTED: string | null = '1,500+';

// Results table: where I've worked and what I've shipped. role = short line, what = what it was.
export const WORK_RESULTS: { name: string; role: string; what: string }[] = [
	{ name: 'Bitsof', role: 'Now', what: 'Tech guy, helping small businesses solve all their tech problems.' },
	{ name: 'PlayStation', role: '2022 to 2024, Software Engineer', what: 'Ran the system that tracks what millions of players own on the PlayStation Store, and built the tools behind store experiments and marketing.' },
	{ name: 'Apple', role: '2021, Software Engineer in Test', what: 'Built automated testing systems for the Safari browser.' },
];

export const SOCIAL_LINE = 'I run social media for my own brands on Instagram, TikTok, YouTube and X, so I know what it takes to get seen.';

// "Works with the tools you already use" logo row. Add a tool by appending an entry.
// file: SVG under public/logos/ (Simple Icons, CC0). null = no official/CC0 SVG on file, shown as a text wordmark.
// Logos are tools I work with; they do not imply partnership or endorsement.
export const TOOLS_LOGOS: { name: string; file: string | null; alt: string }[] = [
	{ name: 'Google Workspace', file: '/logos/google.svg', alt: 'Google Workspace' },
	{ name: 'Apple', file: '/logos/apple.svg', alt: 'Apple' },
	{ name: 'Salesforce', file: '/logos/salesforce.svg', alt: 'Salesforce' },
	{ name: 'Zoho', file: '/logos/zoho.svg', alt: 'Zoho' },
	{ name: 'Shopify', file: '/logos/shopify.svg', alt: 'Shopify' },
	{ name: 'QuickBooks', file: '/logos/quickbooks.svg', alt: 'QuickBooks' },
	{ name: 'Square', file: '/logos/square.svg', alt: 'Square' },
	{ name: 'Toast', file: '/logos/toast.svg', alt: 'Toast' },
	{ name: 'Microsoft 365', file: '/logos/microsoft365.svg', alt: 'Microsoft 365' },
	{ name: 'Make', file: '/logos/make.svg', alt: 'Make' },
	{ name: 'Zapier', file: '/logos/zapier.svg', alt: 'Zapier' },
	{ name: 'Claude Code', file: '/logos/claudecode.svg', alt: 'Claude Code' },
	{ name: 'ChatGPT', file: '/logos/openai.svg', alt: 'ChatGPT' },
	{ name: 'Grok', file: '/logos/grok.svg', alt: 'Grok' },
	{ name: 'Notion', file: '/logos/notion.svg', alt: 'Notion' },
	{ name: 'Slack', file: '/logos/slack.svg', alt: 'Slack' },
	{ name: 'Stripe', file: '/logos/stripe.svg', alt: 'Stripe' },
	{ name: 'Airtable', file: '/logos/airtable.svg', alt: 'Airtable' },
	{ name: 'HubSpot', file: '/logos/hubspot.svg', alt: 'HubSpot' },
	{ name: 'Calendly', file: '/logos/calendly.svg', alt: 'Calendly' },
	{ name: 'Mailchimp', file: '/logos/mailchimp.svg', alt: 'Mailchimp' },
	{ name: 'Gusto', file: '/logos/gusto.svg', alt: 'Gusto' },
];
