import { error } from '@sveltejs/kit';
import { ApiError, createNotesApi } from '#lib/api/notes-client';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params, depends }) => {
	depends('app:notes');

	try {
		return { note: await createNotesApi(fetch).get(params.id) };
	} catch (cause) {
		if (cause instanceof ApiError) {
			error(cause.status >= 400 ? cause.status : 503, cause.message);
		}
		throw cause;
	}
};
