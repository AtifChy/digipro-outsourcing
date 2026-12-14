<script lang="ts">
	import { useInView } from 'motion-sv';
	import NumberTicker from '$lib/components/ui/NumberTicker.svelte';

	const groups = [
		[35, 'BBA and MBA graduates', '#10aae0'],
		[10, 'Part-qualified CAs', '#26c9ad'],
		[2, 'Fellow Chartered Accountants', '#9784fa'],
		[1, 'ACCA member', '#ffad51'],
		[1, 'CISA-certified auditor', '#ef7296'],
		[1, 'AFA/MIPA professional', '#5b86fa']
	] as const;
	const total = groups.reduce((sum, [count]) => sum + count, 0);
	const segments = groups.map(([count, label, color], i) => ({
		count, label, color,
		start: groups.slice(0, i).reduce((sum, [value]) => sum + value, 0)
	}));
	let chart = $state<HTMLDivElement>();
	const view = useInView(() => chart!, () => ({ once: true }));
</script>

<div class="@container rounded-panel bg-surface-wash shadow-panel" bind:this={chart}>
	<div class="grid grid-cols-[39%_1fr] items-center gap-[6%] p-[5.5cqw] @max-[510px]:grid-cols-1 @max-[510px]:gap-4 @max-[510px]:p-6">
		<div class="relative grid aspect-square place-items-center [container-type:inline-size] @max-[510px]:w-[min(180px,100%)] @max-[510px]:justify-self-center">
			<svg viewBox="0 0 200 200" aria-hidden="true" data-entered={view.current}
				class="absolute size-full -rotate-90 data-[entered=true]:motion-safe:animate-arrive">
				{#each segments as {count, color, start}}
					<circle cx="100" cy="100" r="88" fill="none" stroke={color} stroke-width="15"
						pathLength={total} stroke-dasharray="{count - 0.25} {total}" stroke-dashoffset={-start} />
				{/each}
			</svg>
			<h3 class="text-center text-[clamp(14px,8cqw,18px)] font-medium text-copy"><strong class="block text-[29cqw] leading-[1.05] tracking-[-.04em] text-brand-ink"><NumberTicker value={50} />+</strong> professionals</h3>
		</div>
		<dl class="text-ink-secondary">
			{#each segments as {count, label, color}}
				<div class="flex items-center justify-between gap-2.5 py-[11px] [&+div]:border-t [&+div]:border-divider @max-[510px]:py-[9px]">
					<dt class="flex items-center gap-2.5 leading-[1.25]"><span class="size-2.5 flex-none rounded-full" style:background={color}></span>{label}</dt>
					<dd class="text-xl leading-[1.25] font-bold tabular-nums">{count}</dd>
				</div>
			{/each}
		</dl>
	</div>
</div>
