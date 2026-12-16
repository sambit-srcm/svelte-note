import { expect, test } from '@playwright/test';

test.describe('notes JSON API', () => {
	test('supports create, read, update and delete', async ({ request }) => {
		const created = await request.post('/api/notes', {
			data: { title: 'API e2e', body: 'created' }
		});
		expect(created.status()).toBe(201);
		const { note } = (await created.json()) as { note: { id: string; title: string } };
		expect(note.title).toBe('API e2e');

		const fetched = await request.get(`/api/notes/${note.id}`);
		expect(fetched.status()).toBe(200);

		const updated = await request.put(`/api/notes/${note.id}`, {
			data: { title: 'API e2e updated', body: 'changed' }
		});
		expect(updated.status()).toBe(200);
		expect(((await updated.json()) as { note: { title: string } }).note.title).toBe(
			'API e2e updated'
		);

		const removed = await request.delete(`/api/notes/${note.id}`, {
			headers: { 'content-type': 'application/json' }
		});
		expect(removed.status()).toBe(204);

		const gone = await request.get(`/api/notes/${note.id}`);
		expect(gone.status()).toBe(404);
		expect(await gone.json()).toEqual({
			error: { code: 'not_found', message: 'Note not found' }
		});
	});

	test('rejects invalid input with a typed error', async ({ request }) => {
		const empty = await request.post('/api/notes', { data: { title: '', body: '' } });
		expect(empty.status()).toBe(400);
		expect(((await empty.json()) as { error: { code: string } }).error.code).toBe(
			'validation_error'
		);

		const notJson = await request.post('/api/notes', {
			headers: { 'content-type': 'application/json' },
			data: Buffer.from('{oops')
		});
		expect(notJson.status()).toBe(400);
		expect(((await notJson.json()) as { error: { code: string } }).error.code).toBe('invalid_json');
	});

	test('answers CORS preflight for Capacitor origins only', async ({ request }) => {
		const allowed = await request.fetch('/api/notes', {
			method: 'OPTIONS',
			headers: {
				origin: 'capacitor://localhost',
				'access-control-request-method': 'POST'
			}
		});
		expect(allowed.status()).toBe(204);
		expect(allowed.headers()['access-control-allow-origin']).toBe('capacitor://localhost');
		expect(allowed.headers()['access-control-allow-headers']).toContain('x-note-on-client');

		const denied = await request.fetch('/api/notes', {
			method: 'OPTIONS',
			headers: { origin: 'https://evil.example', 'access-control-request-method': 'POST' }
		});
		expect(denied.status()).toBe(403);
		expect(denied.headers()['access-control-allow-origin']).toBeUndefined();
	});
});
