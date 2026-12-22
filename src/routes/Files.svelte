<script lang="ts">
	import { getFiles } from '#lib/files.remote.ts';
	import type { File } from '#lib/server/db/schema.ts';

	type FileData = typeof File.$inferSelect;
</script>

<div class="files">
    {@render files(await getFiles('<root>'))}
</div>

{#snippet files(files: FileData[])}
	<div role="list">
		{#each files as file (file.id)}
			<div role="listitem">
				<p>{file.name}</p>
			</div>
		{/each}
	</div>
{/snippet}
