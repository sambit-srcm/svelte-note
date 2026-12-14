import { getNotesStats } from '#lib/server/notes';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const stats = await getNotesStats();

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
