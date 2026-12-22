<script>
    import { logout, requireUser } from '#lib/auth.remote.ts';
    import Files from './Files.svelte';

    const user = $derived(await requireUser());
</script>

<header></header>
<main></main>

<footer>
    <div class="left">
        <img src="{user?.avatar_url}" alt="{user?.display_name}'s Avatar image">
        <form {...logout}>
            <button>Log Out</button>
        </form>
    </div>
</footer>

<style>
    footer{
        display: flex;
        bottom: 0;
        padding: 1rem;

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