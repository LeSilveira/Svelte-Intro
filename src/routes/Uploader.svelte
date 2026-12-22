<script lang="ts">
	import CloudUpload from '@lucide/svelte/icons/cloud-upload';
	import { uploadFiles } from '../lib/files.remote';
</script>

<form {...uploadFiles} enctype="multipart/form-data">
	<label>
		<input {...uploadFiles.fields.files.as('file multiple')} required />
		<p>Upload</p>
		<CloudUpload />
	</label>

	<button class="primary rounded">
		<p>Upload</p>
		<CloudUpload />
	</button>
</form>

<style>
	form {
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;

		&:not(:has(input:valid)) {
			button {
				display: none;
			}
		}

		&:has(input:valid) {
			label {
				display: none;
			}
		}
	}

	label {
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding: 0.5rem 1rem;
		cursor: pointer;

		input {
			position: absolute;
			opacity: 0%;
			pointer-events: none;
		}
	}
</style>
