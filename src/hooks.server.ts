import { handleErrorWithSentry, init, sentryHandle } from '@sentry/sveltekit';
import { sequence } from '@sveltejs/kit/hooks';

const dsn = process.env.SENTRY_DSN;

if (dsn) {
	init({
		dsn,
		tracesSampleRate: 0.1
	});
}

export const handleError = handleErrorWithSentry();

export const handle = sequence(sentryHandle());
