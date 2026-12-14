import { handleErrorWithSentry, init, sentryHandle } from '@sentry/sveltekit';
import { sequence } from '@sveltejs/kit/hooks';

const dsn = process.env.SENTRY_DSN;

if (dsn) {
	init({
		dsn,
		tracesSampleRate: 0.1
	});
}

const baseHandle = async ({
	event,
	resolve
}: {
	event: Parameters<Parameters<typeof sequence>[0]>[0]['event'];
	resolve: Parameters<Parameters<typeof sequence>[0]>[0]['resolve'];
}) =>
	resolve(event, {
		preload: ({ type }) => type === 'js' || type === 'css' || type === 'font'
	});

export const handleError = dsn
	? handleErrorWithSentry()
	: ({ error }: { error: unknown }) => {
			console.error(error);
			return { message: 'Internal Error' };
		};

export const handle = dsn ? sequence(sentryHandle(), baseHandle) : sequence(baseHandle);
