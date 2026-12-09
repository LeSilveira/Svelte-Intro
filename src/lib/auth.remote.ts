import { form, getRequestEvent } from '$app/server';
import { ClientRequest } from 'http';
import * as v from 'valibot';
import { createClient } from './server/atproto';
import { redirect } from '@sveltejs/kit';
import { dev } from '$app/env';
import { db } from './server/db';
import { user } from './server/db/schema';

export const login = form(
	v.object({
		login: v.pipe(
            v.pipe(
                v.string(), 
                v.trim()), 
            v.nonEmpty('Login cannot be empty'))
	}),
	async (data) => {
		if (dev && data.login === 'test'){
			const {cookies} = getRequestEvent();

			await db.insert(user).values({
				id: 'test',
				handle: 'test',
				display_name: 'test',
				avatar_url:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAACXBIWXMAABYlAAAWJQFJUiTwAAAADElEQVQImWPIEfkPAAJvAYB6pUueAAAAAElFTkSuQmCC'
			}).onConflictDoNothing;

			cookies.set('session_id', 'test', {path: '/'});

			redirect(302, '/');
		}

		const client = createClient();
		console.log('teste');
		const url = await client.authorize(data.login);

		redirect(302, url);
	}
);
