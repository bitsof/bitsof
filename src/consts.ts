export const SITE_TITLE = 'Bitsof | Your tech person, without hiring one';
export const SITE_DESCRIPTION = 'I handle all your tech, so you can run your business. Jeff Do works with small businesses like restaurants, manufacturers, construction firms and real estate teams.';
export const SITE_URL = 'https://www.bitsof.work';
export const CONTACT_EMAIL = 'jeffo@jeffo.io';
// "Text me" button target. No phone number yet, so it opens the contact email. Swap for an sms: link later.
export const TEXT_LINK = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Text me')}`;
export const LINKEDIN_URL = 'https://www.linkedin.com/in/jeffery-do';

// Photo of Jeff (his X profile photo, 400x400 is the largest X serves), at public/images/jeff.jpg.
export const JEFF_PHOTO: string | null = '/images/jeff.jpg';

// Stripe Payment Links. TODO(Jeff): create these in the Stripe dashboard and paste the URLs here.
// While empty, the buttons fall back to the contact email (see offerHref in index.astro).
export const STRIPE_LINK_REVIEW = ''; // Tech Review, $1,500 one-time
export const STRIPE_LINK_COACHING = ''; // Build-it-yourself coaching, $2,000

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
