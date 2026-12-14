export const SITE_TITLE = 'Jeff Do: Your tech person, without hiring one';
export const SITE_DESCRIPTION = 'I handle all your tech, so you can run your business. Jeff Do works with small businesses like restaurants, manufacturers, construction firms and real estate teams.';
export const SITE_URL = 'https://www.bitsof.work';
export const CONTACT_EMAIL = 'jeffo@jeffo.io';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/jeffery-do';

// Photo of Jeff. TODO(Jeff): drop a headshot at public/images/jeff.jpg and set this to '/images/jeff.jpg'.
// While null, the page shows a clearly marked placeholder.
export const JEFF_PHOTO: string | null = null;

// Stripe Payment Links. TODO(Jeff): create these in the Stripe dashboard and paste the URLs here.
// While empty, the buttons fall back to the contact email (see offerHref in index.astro).
export const STRIPE_LINK_REVIEW = ''; // Tech Review, $1,500 one-time
export const STRIPE_LINK_COACHING = ''; // Build-it-yourself coaching, $2,000

// "Works with the tools you already use" logo row. Add a tool by appending an entry.
// file: SVG under public/logos/ (Simple Icons, CC0). null = no official/CC0 SVG on file, shown as a text wordmark.
// Logos are tools I work with; they do not imply partnership or endorsement.
export const TOOLS_LOGOS: { name: string; file: string | null; alt: string }[] = [
	{ name: 'Google Workspace', file: null, alt: 'Google Workspace' },
	{ name: 'Apple', file: '/logos/apple.svg', alt: 'Apple' },
	{ name: 'Salesforce', file: null, alt: 'Salesforce' },
	{ name: 'Zoho', file: '/logos/zoho.svg', alt: 'Zoho' },
	{ name: 'Shopify', file: '/logos/shopify.svg', alt: 'Shopify' },
	{ name: 'QuickBooks', file: '/logos/quickbooks.svg', alt: 'QuickBooks' },
	{ name: 'Square', file: '/logos/square.svg', alt: 'Square' },
	{ name: 'Toast', file: null, alt: 'Toast' },
	{ name: 'Microsoft 365', file: null, alt: 'Microsoft 365' },
	{ name: 'Make', file: '/logos/make.svg', alt: 'Make' },
	{ name: 'Zapier', file: '/logos/zapier.svg', alt: 'Zapier' },
	{ name: 'Claude Code', file: '/logos/claudecode.svg', alt: 'Claude Code' },
	{ name: 'ChatGPT', file: null, alt: 'ChatGPT' },
	{ name: 'Grok', file: null, alt: 'Grok' },
];
