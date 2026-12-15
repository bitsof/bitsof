import type { APIRoute } from 'astro';
import { put } from '@vercel/blob';
import { CONTACT_EMAIL } from '../../consts';
import { parseLead, emailContent } from '../../lib/callback';

// Only this route runs on demand; every page stays prerendered.
export const prerender = false;

const json = (status: number, body: Record<string, unknown>) =>
	new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

// Resend sandbox sender. Override with CALLBACK_FROM_EMAIL once a domain is verified in Resend.
const DEFAULT_FROM = 'Bitsof <onboarding@resend.dev>';

export const POST: APIRoute = async ({ request }) => {
	let raw = '';
	try {
		raw = await request.text();
	} catch {
		return json(400, { ok: false, error: 'bad_request' });
	}
	if (raw.length > 20_000) return json(413, { ok: false, error: 'too_large' });
	let body: unknown;
	try {
		body = JSON.parse(raw);
	} catch {
		return json(400, { ok: false, error: 'bad_json' });
	}

	const parsed = parseLead(body);
	// Honeypot filled: pretend it worked, store and send nothing.
	if (!parsed.ok && parsed.honeypot) return json(200, { ok: true });
	if (!parsed.ok) return json(400, { ok: false, error: 'validation', errors: parsed.errors });

	const { lead } = parsed;
	const when = new Date();
	const id = crypto.randomUUID().slice(0, 8);
	const record = { id, submittedAt: when.toISOString(), ...lead };

	const store = async () => {
		if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error('BLOB_READ_WRITE_TOKEN missing');
		await put(`callbacks/${record.submittedAt.replace(/[:.]/g, '-')}-${id}.json`, JSON.stringify(record, null, 2), {
			access: 'private',
			contentType: 'application/json',
			addRandomSuffix: false,
		});
	};

	const notify = async () => {
		const key = process.env.RESEND_API_KEY;
		if (!key) throw new Error('RESEND_API_KEY missing');
		const { subject, text } = emailContent(lead, when);
		const res = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
			// reply_to only helps Jeff answer from his inbox. Nothing is ever sent to the visitor.
			body: JSON.stringify({ from: process.env.CALLBACK_FROM_EMAIL || DEFAULT_FROM, to: [CONTACT_EMAIL], subject, text, ...(lead.email ? { reply_to: lead.email } : {}) }),
		});
		if (!res.ok) throw new Error(`Resend ${res.status} ${(await res.text()).slice(0, 300)}`);
	};

	const [stored, emailed] = await Promise.allSettled([store(), notify()]);
	if (stored.status === 'rejected') console.error('callback store failed:', String(stored.reason));
	if (emailed.status === 'rejected') console.error('callback email failed:', String(emailed.reason));
	// If either step failed, the full lead goes into the runtime logs so it is never lost.
	if (stored.status === 'rejected' || emailed.status === 'rejected') console.error('CALLBACK_LEAD ' + JSON.stringify(record));

	// Only tell the visitor it failed when nothing captured the lead (not stored, not emailed).
	// The lead is still in the logs above; the visitor can try again or the page offers no other path.
	if (stored.status === 'rejected' && emailed.status === 'rejected') return json(502, { ok: false, error: 'delivery_failed' });
	return json(200, { ok: true });
};
