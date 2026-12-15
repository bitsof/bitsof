// Hero copy (Marketing, final 2026-12-14). Single strings so a follow-up PR can swap them in one place.
export const HERO_HEADLINE = 'You run the business. I\'ll run the tech.';
export const HERO_SUBHEAD = 'Stop being your own IT guy. I\'ll handle the website, leads, ads and AI, start to finish.';
export const SITE_TITLE = 'Bitsof | You run the business. I\'ll run the tech.';
export const SITE_DESCRIPTION = HERO_SUBHEAD;
export const SITE_URL = 'https://www.bitsof.work';
export const CONTACT_EMAIL = 'jeffo@jeffo.io';
// Every CTA goes to the on-site free consultation page (no mailto). `offer` pre-fills a hidden field.
export const CONSULT_LABEL = 'Call me.';
export const CONSULT_NOTE = 'Free, about 15 minutes, no pressure.';
export const CONSULT_PATH = '/consultation';
export const consultHref = (offer?: string) => (offer ? `${CONSULT_PATH}?offer=${offer}` : CONSULT_PATH);
// Allowed `offer` values -> label shown in Jeff's email. Anything else is stored as "general".
export const OFFERS: Record<string, string> = {
	'tech-review': 'Tech Review',
	'3-month-build': '3-Month Build',
	'all-tech-handled': 'All Your Tech Handled',
	'keep-it-running': 'Keep It Running',
	'larger-projects': 'Larger Projects',
	coaching: 'Coaching',
	'we-meet': 'We meet',
	hero: 'Hero',
	nav: 'Header',
	compare: 'Compare',
	faq: 'FAQ',
	footer: 'Footer',
	contact: 'Final CTA',
};
export const LINKEDIN_URL = 'https://www.linkedin.com/in/jeffery-do';

// Photo of Jeff (his X profile photo, 400x400 is the largest X serves), at public/images/jeff.jpg.
// Show it small only (44 to 64px). A large portrait needs a higher-res photo.
export const JEFF_PHOTO: string | null = '/images/jeff.jpg';

// Stripe Payment Links. TODO(Jeff): create these in the Stripe dashboard and paste the URLs here.
// While empty, the buttons fall back to the contact email (see offerHref in index.astro).
export const STRIPE_LINK_REVIEW = ''; // Tech Review, $1,500 one-time
export const STRIPE_LINK_COACHING = ''; // Build-it-yourself coaching, $2,000

// "What I've built" items. Add an item by appending an entry.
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

// Results section stats. ADDED_REVENUE, COST_SAVED and USERS_IMPACTED are figures Jeff approved on 2026-12-14 (no source file).
// The rest are rounded-down "+" of a real total. Sources (read 2026-12-14):
// VIEWS: Post Bridge post analytics, YapSpan + YapLearn posts, all time (only posts published through Post Bridge, from 2026-07-06):
//   1,221 posts. Instagram 596 posts 444,906 views; TikTok 382 posts 95,229; YouTube 243 posts 63,563. Total 603,698.
// PROJECTS_ON_GITHUB: every GitHub repo Jeff has touched (owned incl. forks, orgs, collaborator, contributed to), deduped = 92
//   (see ~/yapdo-verify/bitsof-owner-first/github-repo-sources.tsv). These are repos, not "shipped products".
// Do NOT add a "reach" figure (the old 40,000+ for YapSpan) until a real source backs it.
export const ADDED_REVENUE = '$100M+';
export const COST_SAVED = '$10M+';
export const VIEWS = '1M+';
export const PROJECTS_ON_GITHUB = '90+';
export const USERS_IMPACTED = 'Millions';

// Approved copy, not shown on the page in the redesign (the Work header stays one line). Kept on purpose.
export const SOCIAL_LINE = 'I run social media for my own brands on Instagram, TikTok, YouTube and X, so I know what it takes to get seen.';

// Testimonials: the live site has none, so none ship. The component renders nothing while this is empty.
// Never add a made-up quote.
export const TESTIMONIALS: { quote: string; name: string; business: string; role?: string }[] = [];
