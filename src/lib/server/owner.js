import { createHash, randomUUID } from 'node:crypto';
import { dev } from '$app/env';

const COOKIE_NAME = 'nutritracker_history';
const MAX_AGE_SECONDS = 60 * 60 * 24 * 365;

/** Get a pseudonymous browser owner key without creating a user account. */
export function getOwnerKey(cookies) {
	let token = cookies.get(COOKIE_NAME);
	if (!token || !/^[\da-f-]{36}$/i.test(token)) {
		token = randomUUID();
		cookies.set(COOKIE_NAME, token, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: !dev,
			maxAge: MAX_AGE_SECONDS
		});
	}
	return createHash('sha256').update(token).digest('hex');
}
