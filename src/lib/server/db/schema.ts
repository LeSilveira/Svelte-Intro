import { boolean } from 'drizzle-orm/gel-core';
import { integer, sqliteTable, text, unique } from 'drizzle-orm/sqlite-core';
import { number } from 'valibot';

export const File = sqliteTable(
	'file',
	{
		id: text('id').notNull().primaryKey().$defaultFn(() => crypto.randomUUID()),
		user_id: text('user_id')
			.notNull()
			.references(() => user.id),
		name: text('name').notNull(),
		parent: text('parent').notNull().default('<root>'),
		size: integer('size').notNull(),
		type: text('type').notNull(),
		status: text('status', { enum: ['pending', 'ready'] })
			.notNull()
			.default('pending'),
		shared: boolean('shared').default(false).notNull(),
		created_at: integer('created_at', { mode: 'timestamp' })
			.notNull()
			.$defaultFn(() => new Date()),
		updated_at: integer('updated_at', { mode: 'timestamp' })
			.notNull()
			.$onUpdate(() => new Date())
	},
	(file) => [unique('unique_file').on(file.user_id, file.name, file.parent)]
);

export const user = sqliteTable('user', {
	id: text('id').primaryKey(),
	handle: text('handle'),
	display_name: text('display_name'),
	avatar_url: text('avatar_url'),
	created_at: integer('created_at', { mode: 'timestamp' })
		.notNull()
		.$defaultFn(() => new Date()),
	updated_at: integer('updated_at', { mode: 'timestamp' })
		.notNull()
		.$onUpdate(() => new Date())
		.$defaultFn(() => new Date())
});

export const session = sqliteTable('session', {
	id: text('id')
		.notNull()
		.$defaultFn(() => crypto.randomUUID())
		.primaryKey(),
	user_id: text('user_id')
		.notNull()
		.references(() => user.id),
	created_at: integer('created_at', { mode: 'timestamp' })
		.notNull()
		.$defaultFn(() => new Date()),
	updated_at: integer('updated_at', { mode: 'timestamp' })
		.notNull()
		.$onUpdate(() => new Date()),
	expires_at: integer('expires_at', { mode: 'timestamp' }).notNull()
});

export const atproto_state = sqliteTable('atproto_state', {
	key: text('key').primaryKey(),
	value: text('value').notNull()
});

export const atproto_session = sqliteTable('atproto_session', {
	key: text('key').primaryKey(),
	value: text('value').notNull()
});
