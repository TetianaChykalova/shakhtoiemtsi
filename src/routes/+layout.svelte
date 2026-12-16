<script lang="ts">
	import favicon from '#lib/assets/favicon.ico';
	import type { LayoutProps } from './$types';

	import '#lib/styles/global.css';
	import '#lib/styles/theme.css';
	import Header from '#lib/components/Header/Header.svelte';
	import Footer from '#lib/components/Footer/Footer.svelte';
	import WarningModal from '#lib/components/WarningModal/WarningModal.svelte';
	import { page } from '$app/state';

	const footerRoutes = ['/', '/chronology'];
	const showFooter = $derived(footerRoutes.includes(page.url.pathname));
	const isCanvasPage = $derived(page.url.pathname === '/family');

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Шахтоємці</title>
</svelte:head>

<div class="flex flex-col" class:min-h-dvh={!isCanvasPage} class:h-dvh={isCanvasPage}>
	<Header />
	<main
		class="flex flex-col grow"
		class:items-center={!isCanvasPage}
		class:justify-center={!isCanvasPage}
		class:min-h-0={isCanvasPage}
		class:min-w-0={isCanvasPage}
	>
		{@render children()}
	</main>
	{#if showFooter}
		<Footer />
	{/if}
</div>
<WarningModal />
