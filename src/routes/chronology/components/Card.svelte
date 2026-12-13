<script lang="ts">
	import type { ChronologyData } from '../data';

	interface Props {
		event: ChronologyData;
	}

	const { event }: Props = $props();
</script>

<p>{event.date}</p>
<p>{event.event}</p>
