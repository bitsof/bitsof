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
