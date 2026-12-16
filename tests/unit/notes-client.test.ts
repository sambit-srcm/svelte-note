import { describe, expect, it } from 'vitest';
import { ApiError, createNotesApi } from '../../src/lib/api/notes-client';

const note = {
	id: 'n1',
	title: 'Title',
	body: 'Body',
	createdAt: '2026-01-01T00:00:00.000Z',
	updatedAt: '2026-01-01T00:00:00.000Z'
};

function respond(body: unknown, status = 200): typeof fetch {
	return () =>
		Promise.resolve(
			status === 204
				? new Response(null, { status })
				: new Response(JSON.stringify(body), {
						status,
						headers: { 'content-type': 'application/json' }
					})
		);
}

describe('createNotesApi', () => {
	it('lists notes and prefixes the configured base URL', async () => {
		let requested = '';
		const fetchFn: typeof fetch = (input) => {
			requested = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
			return Promise.resolve(Response.json({ notes: [note] }));
		};

		const notes = await createNotesApi(fetchFn, 'https://api.example').list();

		expect(requested).toBe('https://api.example/api/notes');
		expect(notes).toEqual([note]);
	});

	it('maps API error payloads to typed ApiError values', async () => {
		const api = createNotesApi(
			respond({ error: { code: 'not_found', message: 'Note not found' } }, 404),
			''
		);

		await expect(api.get('missing')).rejects.toMatchObject({
			name: 'ApiError',
			status: 404,
			code: 'not_found',
			message: 'Note not found'
		});
	});

	it('turns network failures into a network_error', async () => {
		const failing: typeof fetch = () => Promise.reject(new TypeError('offline'));

		await expect(createNotesApi(failing, '').list()).rejects.toMatchObject({
			status: 0,
			code: 'network_error'
		});
	});

	it('rejects malformed success payloads instead of trusting them', async () => {
		const api = createNotesApi(respond({ notes: [{ id: 1 }] }), '');
		await expect(api.list()).rejects.toBeInstanceOf(ApiError);
	});

	it('treats 204 as a successful delete', async () => {
		await expect(createNotesApi(respond(null, 204), '').remove('n1')).resolves.toBeUndefined();
	});

	it('labels every request with the client kind', async () => {
		let sent: Headers | undefined;
		const fetchFn: typeof fetch = (_input, init) => {
			sent = new Headers(init?.headers);
			return Promise.resolve(Response.json({ notes: [] }));
		};

		await createNotesApi(fetchFn, '').list();

		expect(sent?.get('x-note-on-client')).toBe('web');
	});
});
