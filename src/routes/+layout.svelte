<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	import '#lib/styles/global.css';
	import '#lib/styles/theme.css';
	import Header from '#lib/components/Header/Header.svelte';
	import Footer from '#lib/components/Footer/Footer.svelte';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Family Tree</title>
</svelte:head>

<div class="flex flex-col root">
	<Header />
	<main class="grow">
		{@render children()}
	</main>
	<Footer />
</div>

<style>
	.root {
		min-height: 100dvh;
	}
</style>
