import { ApiError, createNotesApi, type NotesStats } from '#lib/api/notes-client';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, depends }) => {
	depends('app:notes');

	// The landing page is marketing content first; the stats strip is a nice-to-have.
	// If the API is unreachable (e.g. mobile bundle offline), degrade instead of failing the page.
	let stats: NotesStats | null = null;
	try {
		stats = await createNotesApi(fetch).stats();
	} catch (cause) {
		if (!(cause instanceof ApiError)) throw cause;
		console.warn('Could not load notes stats', cause.code, cause.message);
	}

	return {
		stats,
		highlights: [
			{
				title: 'Capture in seconds',
				body: 'Open a blank note, jot the idea down, and move on — no folders to set up first.'
			},
			{
				title: 'Keep work and life straight',
				body: 'Meeting notes, shopping lists, and half-finished drafts live in one searchable place.'
			},
			{
				title: 'Pick up where you left off',
				body: 'Recent notes stay at the top so yesterday’s context is still there this morning.'
			}
		]
	};
};
