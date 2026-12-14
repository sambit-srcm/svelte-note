export const siteName = 'Note-on';

export const siteDescription =
	'Note-on is a fast personal notes app for capturing ideas, meeting takeaways, and everyday reminders — then finding them again when you need them.';

export function pageTitle(title?: string): string {
	if (!title || title === siteName) {
		return `${siteName} — personal notes that stay out of the way`;
	}

	return `${title} — ${siteName}`;
}
