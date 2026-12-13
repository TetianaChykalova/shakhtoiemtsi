<script lang="ts">
	import type { EmblaCarouselType, EmblaOptionsType } from 'embla-carousel';
  import EmblaCarousel from 'embla-carousel';
	import { chronology } from './data';
	import { onMount } from 'svelte';
	import Card from './components/Card.svelte';

  let viewport: HTMLDivElement;
	let emblaApi: EmblaCarouselType;
	let options: EmblaOptionsType = { loop: false };

	const goToPrev = () => emblaApi?.scrollPrev();
	const goToNext = () => emblaApi?.scrollNext();

  onMount(() => {
		emblaApi = EmblaCarousel(viewport, options);

		return () => {
			emblaApi?.destroy();
		};
	});
</script>

<h1>Хронологія подій</h1>
<div class="embla">
	<div class="embla__viewport" bind:this={viewport}>
		<div class="embla__container">
			{#each chronology as event (event.event)}
				<div class="embla__slide">
					<Card {event} />
				</div>
			{/each}
		</div>
	</div>
	<button class="embla__prev" onclick={goToPrev}>Scroll to prev</button>
	<button class="embla__next" onclick={goToNext}>Scroll to next</button>
</div>

<style>
	.embla__viewport {
		overflow: hidden;
	}

	.embla__container {
		display: flex;
		touch-action: pan-y pinch-zoom;
	}

	.embla__slide {
		flex: 0 0 100%;
		min-width: 0;
	}
</style>
