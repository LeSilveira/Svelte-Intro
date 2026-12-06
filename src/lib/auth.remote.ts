import { form } from '$app/server';
import * as v from 'valibot';

export const login = form(
	v.object({
		login: v.pipe(v.string(), v.nonEmpty('Login cannot be empty'))
	}),
	async (data) => {
		console.log('Received data: ' + data.login);
	}
);
