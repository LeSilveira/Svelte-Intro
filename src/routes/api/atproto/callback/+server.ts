import { createClient } from '#lib/server/atproto.ts';
import { db } from '#lib/server/db/index.ts';
import { session, user } from '#lib/server/db/schema.ts';
import { Agent } from '@atproto/api';
import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from '@sveltejs/kit';

export const GET: RequestHandler = async ({ cookies, url }) => {
	const client = createClient();

	const oauth = await client.callback(url.searchParams);
	const agent = new Agent(oauth.session);
	const user_id = oauth.session.did;

	const profile = await agent.getProfile({ actor: user_id });

	const handle = profile.data.handle ?? null;
	const displayName = profile.data.displayName ?? profile.data.handle ?? user_id;
	const avatar = profile.data.avatar ?? null;
	const now = new Date();
	const expires_at = new Date(now.getTime() + 1000 * 60 * 60 * 24 * 30);

	const session_id = await db.transaction(async (tx) => {
		await tx
			.insert(user)
			.values({
				id: user_id,
				handle,
				display_name: displayName,
				avatar_url: avatar
			})
			.onConflictDoUpdate({
				target: user.id,
				set: {
					handle,
					display_name: displayName,
					avatar_url: avatar
				}
			});

		const [data] = await tx.insert(session).values({ user_id, expires_at }).returning();

		return data.id;
	});

	cookies.set('session_id', session_id, {
		path: '/',
		expires: expires_at
	});

	redirect(302, '/');
};