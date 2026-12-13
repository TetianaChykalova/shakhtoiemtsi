<script lang="ts">
	import type { EmblaCarouselType, EmblaOptionsType } from 'embla-carousel';
	import EmblaCarousel from 'embla-carousel';
	import { chronology } from './data';
	import { onMount } from 'svelte';
	import Card from './components/Card.svelte';

	let viewport: HTMLDivElement;
	let emblaApi: EmblaCarouselType;
	let options: EmblaOptionsType = { loop: false, align: 'center', axis: 'y' };

	let canScrollPrev = $state(false);
	let canScrollNext = $state(false);

	const goToPrev = () => emblaApi?.scrollPrev();
	const goToNext = () => emblaApi?.scrollNext();

	onMount(() => {
		emblaApi = EmblaCarousel(viewport, options);

		const updateScrollState = () => {
			canScrollPrev = emblaApi.canScrollPrev();
			canScrollNext = emblaApi.canScrollNext();
		};

		emblaApi.on('select', updateScrollState);

		updateScrollState();

		return () => {
			emblaApi?.destroy();
		};
	});
</script>

<h1>Хронологія подій</h1>
<div class="embla">
	{#if canScrollPrev}
		<button class="embla__prev" onclick={goToPrev}>Раніше</button>
	{/if}
	<div class="embla__viewport h-full" bind:this={viewport}>
		<div class="embla__container flex flex-col h-full">
			{#each chronology as event (event.event)}
				<div class="embla__slide">
					<Card {event} />
				</div>
			{/each}
		</div>
	</div>
	{#if canScrollNext}
		<button class="embla__next" onclick={goToNext}>Далі</button>
	{/if}
</div>

<style>
	.embla {
		height: 300px;
		--slide-size: 70%;
		--slide-spacing: 20px;
	}
	.embla__viewport {
		overflow: hidden;
	}

	.embla__container {
		touch-action: pan-y pinch-zoom;
		margin-top: calc(var(--slide-spacing) * -1);
	}

	.embla__slide {
		flex: 0 0 var(--slide-size);
		min-height: 0;
		padding-top: var(--slide-spacing);
	}
</style>
