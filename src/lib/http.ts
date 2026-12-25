export const json = (status: number, body: Record<string, unknown>) =>
	new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

// Reads a small JSON body. Returns the parsed value, or the error response to send back.
export async function readJson(request: Request): Promise<{ body: unknown } | { error: Response }> {
	let raw = '';
	try {
		raw = await request.text();
	} catch {
		return { error: json(400, { ok: false, error: 'bad_request' }) };
	}
	if (raw.length > 20_000) return { error: json(413, { ok: false, error: 'too_large' }) };
	try {
		return { body: JSON.parse(raw) };
	} catch {
		return { error: json(400, { ok: false, error: 'bad_json' }) };
	}
}
