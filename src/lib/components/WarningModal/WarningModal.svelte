<script lang="ts">
	import { onMount } from 'svelte';
	import Loader from '#lib/components/Loader/Loader.svelte';

	type ModalState = 'loading' | 'show' | 'hidden';
	let display = $state<ModalState>('loading');

	onMount(() => {
		const isShown = localStorage.getItem('spoiler_modal_shown');
		display = isShown ? 'hidden' : 'show';
	});

	const onClose = () => {
		localStorage.setItem('spoiler_modal_shown', 'true');
		display = 'hidden';
	};
</script>

{#if display !== 'hidden'}
	<div
		data-dialog-backdrop="modal-xl"
		class="fixed inset-0 z-[999] grid h-screen w-screen place-items-center bg-black opacity-60"
	>
			{#if display === 'loading'}
      <div data-dialog="modal-xl">
        <Loader />
      </div>
			{:else}
      <div data-dialog="modal-xl" class="bg-white p-4 rounded-lg bg-red shadow-sm">
				<p>На сайті є спойлери</p>
				<button onclick={onClose} class="cursor-pointer">Домовились</button>
      </div>
			{/if}
	</div>
{/if}
