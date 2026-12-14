import { handleErrorWithSentry, init } from '@sentry/sveltekit';

const dsn = import.meta.env.PUBLIC_SENTRY_DSN as string | undefined;

if (dsn) {
	init({
		dsn,
		tracesSampleRate: 0.1
	});
}

export const handleError = handleErrorWithSentry();
