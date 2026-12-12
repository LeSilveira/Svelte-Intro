import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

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