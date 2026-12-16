import { json } from '@sveltejs/kit';
import { jsonError, readJsonBody } from '#lib/server/http';
import { createNote, listNotes } from '#lib/server/notes';
import { parseNoteInput } from '#lib/notes/validation';
import type { RequestHandler } from './$types';

const noStore = { 'cache-control': 'no-store' };

export const GET: RequestHandler = async () => {
	const notes = await listNotes();
	return json({ notes }, { headers: noStore });
};

export const POST: RequestHandler = async ({ request }) => {
	const body = await readJsonBody(request);
	if (body === undefined) {
		return jsonError(400, 'invalid_json', 'Request body must be valid JSON');
	}

	const parsed = parseNoteInput(body);
	if (!parsed.ok) {
		return jsonError(400, 'validation_error', parsed.message);
	}

	const note = await createNote(parsed.value);
	return json({ note }, { status: 201, headers: noStore });
};
