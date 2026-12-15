import { form, getRequestEvent, query } from '$app/server';
import { ClientRequest } from 'http';
import * as v from 'valibot';
import { createClient } from './server/atproto';
import { redirect } from '@sveltejs/kit';
import { dev } from '$app/env';
import { db } from './server/db';
import { session, user } from './server/db/schema';
import { eq } from 'drizzle-orm';
import { date } from 'drizzle-orm/mysql-core';

export const getUser = query(async () => {
	const { cookies } = getRequestEvent();

	const session_id = cookies.get('session_id');
	if (!session_id) return null;

	if (dev && session_id === 'test') {
		const [result] = await db.select().from(user).limit(1);
		console.log(result);
		return result ?? null;
	}

	const [result] = await db
		.select({
			id: user.id,
			handle: user.handle,
			display_name: user.display_name,
			avatar_url: user.avatar_url,
			created_at: user.created_at,
			updated_at: user.updated_at
		})
		.from(session)
		.innerJoin(user, eq(session.user_id, user.id))
		.where(eq(session.id, session_id))
		.limit(1);
	return result ?? null;
});

export const requireUser = query(async () => {
	const user = await getUser();
	//if (!user) redirect(302, '/login');

	return user;
});

export const login = form(
	v.object({
		login: v.pipe(v.pipe(v.string(), v.trim()), v.nonEmpty('Login cannot be empty'))
	}),
	async (data) => {
		if (dev && data.login === 'test') {
			const { cookies } = getRequestEvent();

			await db.insert(user).values({
				id: '123',
				handle: 'test',
				display_name: 'test',
				avatar_url:
					'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAACXBIWXMAABYlAAAWJQFJUiTwAAAADElEQVQImWPIEfkPAAJvAYB6pUueAAAAAElFTkSuQmCC'
			}).onConflictDoNothing();

			cookies.set('session_id', 'test', { path: '/' });
			redirect(302, '/');
		}

		const client = createClient();
		const url = await client.authorize(data.login);

		redirect(302, url);
	}
);

export const logout = form(async () => {
	const { cookies } = getRequestEvent();

	const session_id = cookies.get('session_id');
	if (!session_id) return;

	if (dev && session_id === 'test') {
		cookies.delete('session_id', { path: '/' });
		return;
	}

	const [data] = await db.select().from(session).where(eq(session.id, session_id));
	if (!data) return;

	const client = createClient();
	await client.revoke(data.user_id);

	await db.delete(session).where(eq(session.id, session_id));

	cookies.delete('session_id', { path: '/' });
})