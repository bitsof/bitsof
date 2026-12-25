import type { APIRoute } from 'astro';
import { parseLead, emailContent } from '../../lib/callback';
import { deliverLead } from '../../lib/deliver';
import { json, readJson } from '../../lib/http';

// Only the /api routes run on demand; every page stays prerendered.
export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
	const read = await readJson(request);
	if ('error' in read) return read.error;

	const parsed = parseLead(read.body);
	// Honeypot filled: pretend it worked, store and send nothing.
	if (!parsed.ok && parsed.honeypot) return json(200, { ok: true });
	if (!parsed.ok) return json(400, { ok: false, error: 'validation', errors: parsed.errors });

	const { lead } = parsed;
	const when = new Date();
	const id = crypto.randomUUID().slice(0, 8);
	const record = { id, submittedAt: when.toISOString(), ...lead };

	const delivered = await deliverLead({ id, when, record, ...emailContent(lead, when), replyTo: lead.email });
	// Only tell the visitor it failed when nothing captured the lead (not stored, not emailed).
	// The lead is still in the logs; the visitor can try again or the page offers no other path.
	if (!delivered) return json(502, { ok: false, error: 'delivery_failed' });
	return json(200, { ok: true });
};
