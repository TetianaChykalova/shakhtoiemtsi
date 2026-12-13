<script lang="ts">
	import type { ChronologyData } from '../data';

	interface Props {
		event: ChronologyData;
	}

	const { event }: Props = $props();
</script>

<div class='bg-primary h-full w-full'>
	<p>{event.date}</p>
	<p>{event.event}</p>
</div>

