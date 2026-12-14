import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		features: [
			{
				title: 'Fast capture',
				body: 'Start a note from a title or a blank page. No templates required for everyday writing.'
			},
			{
				title: 'Edit anytime',
				body: 'Open a note, tweak the wording, and save. Updates show up in your list immediately.'
			},
			{
				title: 'Clear overview',
				body: 'See titles and short previews so you can scan what matters without opening every note.'
			},
			{
				title: 'Delete with intent',
				body: 'Remove drafts you no longer need and keep the workspace focused on what’s current.'
			},
			{
				title: 'Works on the go',
				body: 'A mobile-friendly layout so you can add a reminder between meetings or on the commute.'
			},
			{
				title: 'Private by default',
				body: 'Your notes stay in your workspace. Share only what you choose to share later.'
			}
		]
	};
};
