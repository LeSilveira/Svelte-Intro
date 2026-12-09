import { getRequestEvent } from '$app/server';
import {
	buildAtprotoLoopbackClientMetadata,
	NodeOAuthClient,
	type NodeSavedSession,
	type NodeSavedState
} from '@atproto/oauth-client-node';
import { db } from './db';
import { atproto_session, atproto_state } from './db/schema';
import { eq } from 'drizzle-orm';

const SCOPE = 'atproto rpc:app.bsky.actor.getProfile?aud=did:web:api.bsky.app#bsky_appview';
const CALLBACK = `api/atproto/callback`;


export function createClient() {
	const { url } = getRequestEvent();

	return new NodeOAuthClient({
		clientMetadata: buildAtprotoLoopbackClientMetadata({
			scope: SCOPE,
			redirect_uris: [`${url.origin.replace('localhost', '127.0.0.1')}/${CALLBACK}`]
		}),
		stateStore: {
			async get(key) {
				const [data] = await db.select().from(atproto_state).where(eq(atproto_state.key, key));
				return data && (JSON.parse(data.value) as NodeSavedState);
			},
			async set(key, value) {
				await db.insert(atproto_state).values({ key, value: JSON.stringify(value) });
			},
			async del(key) {
				await db.delete(atproto_state).where(eq(atproto_state.key, key));
			}
		},
		sessionStore: {
			async get(key) {
				const [data] = await db.select().from(atproto_session).where(eq(atproto_session.key, key));
				return data && (JSON.parse(data.value) as NodeSavedSession);
			},
			async set(key, value) {
				await db.insert(atproto_session).values({ key, value: JSON.stringify(value) });
			},
			async del(key) {
				await db.delete(atproto_session).where(eq(atproto_session.key, key));
			}
		}
	});
}