import { fail, redirect } from '@sveltejs/kit';
import { readStringField } from '#lib/server/form';
import { createNote } from '#lib/server/notes';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		title: '',
		body: ''
	};
};

export const actions: Actions = {
	default: async ({ request }) => {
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

		const note = await createNote({ title, body });
		redirect(303, `/notes/${note.id}`);
	}
};
