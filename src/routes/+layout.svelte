<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	import "#lib/styles/global.css";
	import "#lib/styles/theme.css";

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Family Tree</title>
</svelte:head>

{@render children()}
