import { OFFERS } from '../consts';

export type Lead = {
	name: string;
	phone: string;
	email: string;
	business: string;
	details: string;
	offer: string;
	offerLabel: string;
};

export type Parsed = { ok: true; lead: Lead } | { ok: false; honeypot?: boolean; errors: Record<string, string> };

export const str = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max + 1) : '');

// Phone/email rules shared by every lead form (server and browser).
export function contactErrors(phone: string, email: string) {
	const errors: Record<string, string> = {};
	if (phone && (phone.length > 40 || !/^[0-9+().\-\s xX#]+$/.test(phone) || phone.replace(/\D/g, '').length < 7)) errors.phone = 'That phone number doesn\'t look right.';
	if (email && (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) errors.email = 'That email doesn\'t look right.';
	if (!phone && !email) errors.contact = 'Add a phone number or an email so I can reach you.';
	return errors;
}

// Server-side validation. Honeypot is the `website` field: real visitors never see or fill it.
export function parseLead(body: unknown): Parsed {
	const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
	if (typeof b.website === 'string' && b.website.trim() !== '') return { ok: false, honeypot: true, errors: {} };

	const name = str(b.name, 100);
	const phone = str(b.phone, 40);
	const email = str(b.email, 200);
	const business = str(b.business, 150);
	const details = str(b.details, 2000);
	const offerRaw = str(b.offer, 40);
	const errors: Record<string, string> = {};

	if (!name) errors.name = 'Please tell me your name.';
	else if (name.length > 100) errors.name = 'That name is too long.';
	Object.assign(errors, contactErrors(phone, email));
	if (business.length > 150) errors.business = 'That is too long.';
	if (details.length > 2000) errors.details = 'That is too long. Please keep it under 2,000 characters.';

	if (Object.keys(errors).length) return { ok: false, errors };
	const offer = Object.prototype.hasOwnProperty.call(OFFERS, offerRaw) ? offerRaw : 'general';
	return { ok: true, lead: { name, phone, email, business, details, offer, offerLabel: OFFERS[offer] ?? 'General' } };
}

export const ptTime = (d: Date) =>
	d.toLocaleString('en-US', { timeZone: 'America/Los_Angeles', dateStyle: 'full', timeStyle: 'long' });

export function emailContent(lead: Lead, when: Date) {
	const subject = `Call back: ${lead.name} (${lead.offerLabel})`.slice(0, 200);
	const text = [
		`Call back requested`,
		``,
		`Name: ${lead.name}`,
		`Phone: ${lead.phone || '(none)'}`,
		`Email: ${lead.email || '(none)'}`,
		`Business: ${lead.business || '(none)'}`,
		`Offer / source: ${lead.offerLabel}`,
		`Submitted: ${ptTime(when)}`,
		``,
		`What's eating the most time:`,
		lead.details || '(left blank)',
	].join('\n');
	return { subject, text };
}
