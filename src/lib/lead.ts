import { str, contactErrors, ptTime } from './callback';

// Allowed `source_section` slugs -> label in Jeff's email. Anything else is stored as "general".
export const LEAD_SECTIONS: Record<string, string> = {
	'inventory-management': 'Inventory management',
	'report-creation': 'Report creation',
	'invoice-system': 'Invoice system',
	'zelle-payment-management': 'Zelle payment management',
	'email-management': 'Company email management',
	'automatic-texting': 'Automatic texting',
	'automatic-lead-finding': 'Automatic lead finding',
	'cold-email-systems': 'Cold email systems',
};
const DEFAULT_SECTION = 'general';

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
type Utm = Record<(typeof UTM_KEYS)[number], string>;

export type SectionLead = {
	email: string;
	phone: string;
	source_page: string;
	source_section: string;
	referrer: string;
} & Utm;

export type ParsedSectionLead = { ok: true; lead: SectionLead } | { ok: false; honeypot?: boolean; errors: Record<string, string> };

// Tracking values are never worth rejecting a lead over: flatten to one line and cut to length.
const line = (v: unknown, max: number) => str(v, max).replace(/\s+/g, ' ').slice(0, max);

export function parseSectionLead(body: unknown): ParsedSectionLead {
	const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
	if (typeof b.website === 'string' && b.website.trim() !== '') return { ok: false, honeypot: true, errors: {} };

	const phone = str(b.phone, 40);
	const email = str(b.email, 200);
	const errors = contactErrors(phone, email);
	if (Object.keys(errors).length) return { ok: false, errors };

	const section = str(b.source_section, 60);
	const utm = Object.fromEntries(UTM_KEYS.map((k) => [k, line(b[k], 200)])) as Utm;
	return {
		ok: true,
		lead: {
			email,
			phone: phone.replace(/\s+/g, ' '),
			source_page: line(b.source_page, 500),
			source_section: Object.prototype.hasOwnProperty.call(LEAD_SECTIONS, section) ? section : DEFAULT_SECTION,
			referrer: line(b.referrer, 500),
			...utm,
		},
	};
}

export function sectionEmailContent(lead: SectionLead, when: Date) {
	const label = LEAD_SECTIONS[lead.source_section] ?? 'General';
	const subject = `New lead: ${label} (${lead.phone || lead.email})`.slice(0, 200);
	const text = [
		`New lead from the website`,
		``,
		`Wants: ${label}`,
		`Phone: ${lead.phone || '(none)'}`,
		`Email: ${lead.email || '(none)'}`,
		`Submitted: ${ptTime(when)}`,
		``,
		`source_page: ${lead.source_page || '(none)'}`,
		`source_section: ${lead.source_section}`,
		`referrer: ${lead.referrer || '(none)'}`,
		...UTM_KEYS.map((k) => `${k}: ${lead[k] || '(none)'}`),
	].join('\n');
	return { subject, text };
}
