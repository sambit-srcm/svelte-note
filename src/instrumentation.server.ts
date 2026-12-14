import { init } from '@sentry/sveltekit';

const dsn = process.env.SENTRY_DSN;

if (dsn) {
	init({
		dsn,
		tracesSampleRate: 0.1
	});
}
