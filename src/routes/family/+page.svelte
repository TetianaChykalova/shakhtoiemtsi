<script lang="ts">
	import { onMount } from 'svelte';
	import { draw } from './helpers';

	type LoadingState = 'loading' | 'done' | 'error';

	let canvasWrapper: HTMLDivElement;
	let canvas: HTMLCanvasElement;

	let display = $state<LoadingState>('loading');

	onMount(() => {
		const autosize = () => {
			const ctx = canvas.getContext('2d');

			const width = canvasWrapper.clientWidth;
			const height = canvasWrapper.clientHeight;
			const dpr = window.devicePixelRatio || 1;

			if (!ctx || !width || !height) {
				display = 'error';
				return;
			}

			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);

			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			draw(ctx, width, height);

			display = 'done';
		};

		autosize();

		const observer = new ResizeObserver(autosize);
		observer.observe(canvasWrapper);

		return () => observer.disconnect();
	});
</script>

{#if display === 'error'}
	<p>Щось пішло не так</p>
{/if}

<div class="flex-1 flex flex-col w-full h-full min-h-0">
	<h1 class="text-center shrink-0">Родина Кардинал</h1>

	<div bind:this={canvasWrapper} class="flex-1 min-h-0 min-w-0 p-10 flex">
		<canvas bind:this={canvas} class="canvas flex-1 min-h-0 min-w-0 block border bg-secondary">
			Ваш браузер не підтримує canvas.
		</canvas>
	</div>
</div>

<style>
	.canvas {
		image-rendering: pixelated;
	}
</style>
