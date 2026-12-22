<script>
    import { logout, requireUser } from '#lib/auth.remote.ts';
    import Uploader from './Uploader.svelte';
    import Files from './Files.svelte';

    const user = $derived(await requireUser());
</script>

<header></header>
<main>
    <Files />
</main>

<footer>
    <div class="left">
        <img src="{user?.avatar_url}" alt="{user?.display_name}'s Avatar image">
        <form {...logout}>
            <button>Log Out</button>
        </form>
    </div>

    <div class="right">
        <Uploader />
    </div>
</footer>

<style>
    footer{
        position: fixed;
        display: flex;
        bottom: 0;
        padding: 1rem;
        width: 100%;
        align-items: center;
        justify-content: space-between;

        img{
            width: 4rem;
            height: 4rem;
            border-radius: 9999px;
            corner-shape: squircle;
        }

        .left{
            display: flex;
            gap: 1rem;
            align-items: center;
            justify-content: center;
        }
    }
</style>