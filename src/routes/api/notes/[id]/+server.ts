import { json } from '@sveltejs/kit';
import { jsonError, readJsonBody } from '#lib/server/http';
import { deleteNote, getNote, updateNote } from '#lib/server/notes';
import { parseNoteInput } from '#lib/notes/validation';
import type { RequestHandler } from './$types';

const noStore = { 'cache-control': 'no-store' };

export const GET: RequestHandler = async ({ params }) => {
	const note = await getNote(params.id);
	if (!note) {
		return jsonError(404, 'not_found', 'Note not found');
	}
	return json({ note }, { headers: noStore });
};

export const PUT: RequestHandler = async ({ params, request }) => {
	const body = await readJsonBody(request);
	if (body === undefined) {
		return jsonError(400, 'invalid_json', 'Request body must be valid JSON');
	}

	const parsed = parseNoteInput(body);
	if (!parsed.ok) {
		return jsonError(400, 'validation_error', parsed.message);
	}

	const note = await updateNote(params.id, parsed.value);
	if (!note) {
		return jsonError(404, 'not_found', 'Note not found');
	}
	return json({ note }, { headers: noStore });
};

export const DELETE: RequestHandler = async ({ params }) => {
	const deleted = await deleteNote(params.id);
	if (!deleted) {
		return jsonError(404, 'not_found', 'Note not found');
	}
	return new Response(null, { status: 204, headers: noStore });
};
