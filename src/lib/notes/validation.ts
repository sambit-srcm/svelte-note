import type { Note, NoteInput } from '#lib/types';

export const TITLE_MAX_LENGTH = 200;
export const BODY_MAX_LENGTH = 20_000;

export type ParseNoteInputResult = { ok: true; value: NoteInput } | { ok: false; message: string };

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Validate untrusted note input. Shared by the API (server boundary) and the
 * forms (fast client feedback). The server result is authoritative.
 */
export function parseNoteInput(raw: unknown): ParseNoteInputResult {
	if (!isRecord(raw)) {
		return { ok: false, message: 'Request body must be a JSON object' };
	}

	const { title, body } = raw;
	if (typeof title !== 'string' || typeof body !== 'string') {
		return { ok: false, message: 'Title and body must be strings' };
	}

	if (!title.trim() && !body.trim()) {
		return { ok: false, message: 'Add a title or some body text' };
	}

	if (title.length > TITLE_MAX_LENGTH) {
		return { ok: false, message: `Title must be ${TITLE_MAX_LENGTH} characters or fewer` };
	}

	if (body.length > BODY_MAX_LENGTH) {
		return { ok: false, message: `Body must be ${BODY_MAX_LENGTH} characters or fewer` };
	}

	return { ok: true, value: { title, body } };
}

/** Runtime guard for notes received over the wire. */
export function isNote(value: unknown): value is Note {
	return (
		isRecord(value) &&
		typeof value.id === 'string' &&
		typeof value.title === 'string' &&
		typeof value.body === 'string' &&
		typeof value.createdAt === 'string' &&
		typeof value.updatedAt === 'string'
	);
}
