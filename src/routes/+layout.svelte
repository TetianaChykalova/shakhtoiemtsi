<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	import '#lib/styles/global.css';
	import '#lib/styles/theme.css';
	import Header from '#lib/components/Header/Header.svelte';
	import Footer from '#lib/components/Footer/Footer.svelte';
	import WarningModal from '#lib/components/WarningModal/WarningModal.svelte';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Family Tree</title>
</svelte:head>

<div class="flex flex-col root">
	<Header />
	<main class="grow place-items-center">
		{@render children()}
	</main>
	<Footer />
</div>
<WarningModal />

<style>
	.root {
		min-height: 100dvh;
	}
</style>
