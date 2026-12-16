import { json } from '@sveltejs/kit';
import { getNotesStats } from '#lib/server/notes';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
	const stats = await getNotesStats();
	return json({ stats }, { headers: { 'cache-control': 'no-store' } });
};
