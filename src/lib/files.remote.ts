import { form, query } from '$app/server';
import * as v from 'valibot';
import { requireUser } from './auth.remote';
import { db } from './server/db';
import { File } from './server/db/schema';
import { and, eq } from 'drizzle-orm';

export const getFiles = query(v.string(), async (parent) => {
	const user = await requireUser();

	const data = await db
		.select()
		.from(File)
		.where(and(eq(File.parent, parent), eq(File.user_id, user.id), eq(File.status, 'ready')));

	return data;
});

export const uploadFiles = form(
    v.object({
        files: v.pipe(v.array(v.file()), v.minLength(1))
    }),
    async (data) => {
        console.log(data);
    }
);
