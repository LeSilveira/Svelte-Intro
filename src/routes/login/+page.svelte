<script lang="ts">
	import logo from '#lib/assets/logo.svg';
	import { login } from '#lib/auth.remote.ts';
</script>

<div class="splash">
	<form {...login}>
		<img src={logo} alt="Squirrel logo" />

		{#each login.fields.login.issues() as issue}
			<p role="alert">{issue.message}</p>
		{/each}

		<label>
			Sign in
			<input {...login.fields.login.as('text')} class="rounded" />
		</label>

		<button class="primary rounded">Log in to Squirrel</button>
	</form>
</div>

<style>
	.splash {
		position: fixed;
		width: 100%;
		height: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		max-width: 40rem;

		input {
			display: block;
			width: 100%;
			margin: 0.5rem 0;
		}

		button {
			display: block;
			width: 100%;
		}
	}
</style>
