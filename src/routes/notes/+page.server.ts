import { fail } from '@sveltejs/kit';
import { readStringField } from '#lib/server/form';
import { deleteNote, listNotes } from '#lib/server/notes';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const notes = await listNotes();
	return { notes };
};

export const actions: Actions = {
	delete: async ({ request }) => {
		const form = await request.formData();
		const id = readStringField(form, 'id');

		if (!id) {
			return fail(400, { message: 'Missing note id' });
		}

		const deleted = await deleteNote(id);
		if (!deleted) {
			return fail(404, { message: 'Note not found' });
		}

		return { success: true };
	}
};
