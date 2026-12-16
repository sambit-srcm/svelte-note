import { json } from '@sveltejs/kit';

/** Machine-readable API error codes. Part of the API contract. */
export type ApiErrorCode =
	'validation_error' | 'invalid_json' | 'not_found' | 'method_not_allowed' | 'internal_error';

export function jsonError(status: number, code: ApiErrorCode, message: string): Response {
	return json({ error: { code, message } }, { status });
}

/** Parse a JSON request body. Returns `undefined` when the body is not valid JSON. */
export async function readJsonBody(request: Request): Promise<unknown> {
	try {
		return (await request.json()) as unknown;
	} catch {
		return undefined;
	}
}
