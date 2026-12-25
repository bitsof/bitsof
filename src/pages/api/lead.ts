import type { APIRoute } from 'astro';
import { parseSectionLead, sectionEmailContent } from '../../lib/lead';
import { deliverLead } from '../../lib/deliver';
import { json, readJson } from '../../lib/http';

// Email/phone leads from the section forms on the /solutions pages.
export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
	const read = await readJson(request);
	if ('error' in read) return read.error;

	const parsed = parseSectionLead(read.body);
	// Honeypot filled: pretend it worked, store and send nothing.
	if (!parsed.ok && parsed.honeypot) return json(200, { ok: true });
	if (!parsed.ok) return json(400, { ok: false, error: 'validation', errors: parsed.errors });

	const { lead } = parsed;
	const when = new Date();
	const id = crypto.randomUUID().slice(0, 8);
	// This exact object is stored in Blob and sent to LEAD_WEBHOOK_URL.
	const record = { id, timestamp: when.toISOString(), ...lead };

	const delivered = await deliverLead({
		id,
		when,
		record,
		...sectionEmailContent(lead, when),
		replyTo: lead.email,
		webhookUrl: process.env.LEAD_WEBHOOK_URL,
	});
	if (!delivered) return json(502, { ok: false, error: 'delivery_failed' });
	return json(200, { ok: true });
};
