import { error, fail, redirect } from '@sveltejs/kit';
import { readStringField } from '#lib/server/form';
import { deleteNote, getNote, updateNote } from '#lib/server/notes';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const note = await getNote(params.id);

	if (!note) {
		error(404, 'Note not found');
	}

	return { note };
};

export const actions: Actions = {
	save: async ({ request, params }) => {
		const form = await request.formData();
		const title = readStringField(form, 'title');
		const body = readStringField(form, 'body');

		if (!title.trim() && !body.trim()) {
			return fail(400, {
				message: 'Add a title or some body text',
				title,
				body
			});
		}

		const updated = await updateNote(params.id, { title, body });
		if (!updated) {
			error(404, 'Note not found');
		}

		return { success: true, note: updated };
	},

	delete: async ({ params }) => {
		const deleted = await deleteNote(params.id);
		if (!deleted) {
			error(404, 'Note not found');
		}

		redirect(303, '/notes');
	}
};
