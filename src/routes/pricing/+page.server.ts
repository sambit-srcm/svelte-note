import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return {
		plans: [
			{
				name: 'Personal',
				price: 'Free',
				detail: 'Unlimited personal notes, basic editing, and access on your devices.',
				cta: 'Start writing',
				href: '/notes',
				featured: false
			},
			{
				name: 'Plus',
				price: '$6/mo',
				detail: 'Priority sync, version history, and richer search across large notebooks.',
				cta: 'See features',
				href: '/features',
				featured: true
			},
			{
				name: 'Team',
				price: '$12/user',
				detail: 'Shared spaces for project notes, meeting logs, and lightweight collaboration.',
				cta: 'Talk to us',
				href: '/',
				featured: false
			}
		] as const
	};
};
