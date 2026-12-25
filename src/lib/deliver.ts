import { put } from '@vercel/blob';
import { CONTACT_EMAIL } from '../consts';

// Resend sandbox sender. Override with CALLBACK_FROM_EMAIL once a domain is verified in Resend.
const DEFAULT_FROM = 'Bitsof <onboarding@resend.dev>';
const WEBHOOK_TIMEOUT_MS = 5000;

type Delivery = {
	id: string;
	when: Date;
	record: Record<string, unknown>;
	subject: string;
	text: string;
	replyTo?: string;
	// Optional: POST the same JSON record here (LEAD_WEBHOOK_URL). Its failure never fails the visitor.
	webhookUrl?: string;
};

// Stores the lead in private Blob and emails it to Jeff. True if either one worked.
export async function deliverLead({ id, when, record, subject, text, replyTo, webhookUrl }: Delivery): Promise<boolean> {
	const store = async () => {
		if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error('BLOB_READ_WRITE_TOKEN missing');
		await put(`callbacks/${when.toISOString().replace(/[:.]/g, '-')}-${id}.json`, JSON.stringify(record, null, 2), {
			access: 'private',
			contentType: 'application/json',
			addRandomSuffix: false,
		});
	};

	const notify = async () => {
		const key = process.env.RESEND_API_KEY;
		if (!key) throw new Error('RESEND_API_KEY missing');
		const res = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
			// reply_to only helps Jeff answer from his inbox. Nothing is ever sent to the visitor.
			body: JSON.stringify({ from: process.env.CALLBACK_FROM_EMAIL || DEFAULT_FROM, to: [CONTACT_EMAIL], subject, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
		});
		if (!res.ok) throw new Error(`Resend ${res.status} ${(await res.text()).slice(0, 300)}`);
	};

	const forward = async () => {
		if (!webhookUrl) return;
		const res = await fetch(webhookUrl, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(record),
			signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
		});
		if (!res.ok) throw new Error(`status ${res.status}`);
	};

	const [stored, emailed, forwarded] = await Promise.allSettled([store(), notify(), forward()]);
	if (stored.status === 'rejected') console.error('callback store failed:', String(stored.reason));
	if (emailed.status === 'rejected') console.error('callback email failed:', String(emailed.reason));
	// The webhook URL can hold a secret and shows up in some fetch errors, so keep it out of the logs.
	if (forwarded.status === 'rejected') console.error(`lead webhook failed for ${id}:`, String(forwarded.reason).replaceAll(webhookUrl ?? '', '[webhook]'));
	// If either step failed, the full lead goes into the runtime logs so it is never lost.
	if (stored.status === 'rejected' || emailed.status === 'rejected') console.error('CALLBACK_LEAD ' + JSON.stringify(record));

	return stored.status === 'fulfilled' || emailed.status === 'fulfilled';
}
