<script lang="ts">
	import DemoLinks from './demo/DemoLinks.svelte';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import '#lib/styles/index.css';

	let { children }: LayoutProps = $props();
</script>

<style>
	.app{
		position: fixed;
		width: 100%;
		height: 100%;
		background: linear-gradient(135deg in oklch, oklch(18.50% 0.0482 269.30) 0.0%, oklch(18.89% 0.0516 268.73) 3.2%, oklch(19.36% 0.0562 267.99) 6.5%, oklch(19.91% 0.0616 267.10) 9.7%, oklch(20.53% 0.0678 266.11) 12.9%, oklch(21.21% 0.0743 265.05) 16.1%, oklch(21.95% 0.0808 263.96) 19.4%, oklch(22.73% 0.0872 262.88) 22.6%, oklch(23.56% 0.0931 261.84) 25.8%, oklch(24.41% 0.0982 260.88) 29.0%, oklch(25.29% 0.1023 260.03) 32.3%, oklch(26.20% 0.1042 259.52) 35.5%, oklch(27.11% 0.1056 259.09) 38.7%, oklch(28.05% 0.1079 258.84) 41.9%, oklch(29.00% 0.1100 258.59) 45.2%, oklch(30.01% 0.1106 258.47) 48.4%, oklch(31.07% 0.1109 258.30) 51.6%, oklch(32.20% 0.1109 258.00) 54.8%, oklch(33.40% 0.1107 257.49) 58.1%, oklch(34.67% 0.1105 256.69) 61.3%, oklch(36.04% 0.1103 255.52) 64.5%, oklch(37.52% 0.1102 253.90) 67.7%, oklch(39.25% 0.1099 251.66) 71.0%, oklch(41.21% 0.1092 248.88) 74.2%, oklch(43.33% 0.1084 245.71) 77.4%, oklch(45.53% 0.1074 242.30) 80.6%, oklch(47.73% 0.1064 238.79) 83.9%, oklch(49.87% 0.1053 235.33) 87.1%, oklch(51.87% 0.1042 232.07) 90.3%, oklch(53.66% 0.1033 229.15) 93.5%, oklch(55.16% 0.1025 226.71) 96.8%, oklch(56.30% 0.1020 224.91) 100.0%);
	}
</style>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="app">
	{@render children()}
</div>

<DemoLinks />
