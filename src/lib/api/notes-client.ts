import { CLIENT_HEADER, getClientKind } from '#lib/api/client-kind';
import { isNote } from '#lib/notes/validation';
import type { Note, NoteInput } from '#lib/types';

/**
 * Typed client for the Note-on JSON API.
 *
 * - Web: same-origin (`VITE_API_BASE` unset), so SSR loads call the API internally.
 * - Mobile: the static bundle talks to the deployed API via an absolute base URL.
 */

export type NotesStats = { total: number; latestTitle: string | null };

export class ApiError extends Error {
	readonly status: number;
	readonly code: string;

	constructor(status: number, code: string, message: string) {
		super(message);
		this.name = 'ApiError';
		this.status = status;
		this.code = code;
	}
}

type FetchFn = typeof fetch;

const REQUEST_TIMEOUT_MS = 10_000;

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function getApiBase(): string {
	const base = import.meta.env.VITE_API_BASE ?? '';
	return base.replace(/\/+$/, '');
}

async function readJson(response: Response): Promise<unknown> {
	try {
		return (await response.json()) as unknown;
	} catch {
		return null;
	}
}

function toApiError(status: number, payload: unknown): ApiError {
	if (isRecord(payload) && isRecord(payload.error)) {
		const { code, message } = payload.error;
		if (typeof code === 'string' && typeof message === 'string') {
			return new ApiError(status, code, message);
		}
	}
	return new ApiError(status, 'unexpected_error', 'Something went wrong. Please try again.');
}

export function createNotesApi(fetchFn: FetchFn = fetch, baseUrl: string = getApiBase()) {
	async function request(path: string, init: RequestInit = {}): Promise<unknown> {
		let response: Response;
		try {
			// Mutating requests always declare JSON, even without a body (DELETE). SvelteKit's
			// CSRF check rejects cross-origin writes that could skip a CORS preflight, so this
			// is part of the API contract, not just a formatting detail.
			const isMutation = init.method !== undefined && init.method !== 'GET';

			response = await fetchFn(`${baseUrl}${path}`, {
				...init,
				headers: {
					accept: 'application/json',
					[CLIENT_HEADER]: getClientKind(),
					...(isMutation ? { 'content-type': 'application/json' } : {}),
					...init.headers
				},
				signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
			});
		} catch {
			throw new ApiError(0, 'network_error', 'Cannot reach the server. Check your connection.');
		}

		if (response.status === 204) return null;

		const payload = await readJson(response);
		if (!response.ok) throw toApiError(response.status, payload);
		return payload;
	}

	function readNote(payload: unknown): Note {
		if (isRecord(payload) && isNote(payload.note)) return payload.note;
		throw new ApiError(502, 'invalid_response', 'The server returned an unexpected response.');
	}

	return {
		async list(): Promise<Note[]> {
			const payload = await request('/api/notes');
			if (isRecord(payload) && Array.isArray(payload.notes) && payload.notes.every(isNote)) {
				return payload.notes;
			}
			throw new ApiError(502, 'invalid_response', 'The server returned an unexpected response.');
		},

		async get(id: string): Promise<Note> {
			return readNote(await request(`/api/notes/${encodeURIComponent(id)}`));
		},

		async create(input: NoteInput): Promise<Note> {
			return readNote(await request('/api/notes', { method: 'POST', body: JSON.stringify(input) }));
		},

		async update(id: string, input: NoteInput): Promise<Note> {
			return readNote(
				await request(`/api/notes/${encodeURIComponent(id)}`, {
					method: 'PUT',
					body: JSON.stringify(input)
				})
			);
		},

		async remove(id: string): Promise<void> {
			await request(`/api/notes/${encodeURIComponent(id)}`, { method: 'DELETE' });
		},

		async stats(): Promise<NotesStats> {
			const payload = await request('/api/stats');
			if (isRecord(payload) && isRecord(payload.stats)) {
				const { total, latestTitle } = payload.stats;
				if (
					typeof total === 'number' &&
					(typeof latestTitle === 'string' || latestTitle === null)
				) {
					return { total, latestTitle };
				}
			}
			throw new ApiError(502, 'invalid_response', 'The server returned an unexpected response.');
		}
	};
}

/** Message safe to show users for any thrown value. */
export function describeError(error: unknown): string {
	return error instanceof ApiError ? error.message : 'Something went wrong. Please try again.';
}
