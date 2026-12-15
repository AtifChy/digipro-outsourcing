<script lang="ts">
  // Adapted from https://sv-animations.vercel.app/r/number-ticker.json
  import { useInView } from "motion-sv";
  import { cubicOut } from "svelte/easing";
  import { prefersReducedMotion, Tween } from "svelte/motion";

  let { value }: { value: number } = $props();
  let element = $state<HTMLSpanElement>();
  const view = useInView(
    () => element!,
    () => ({ once: true }),
  );
  const count = new Tween(0, { duration: 1100, easing: cubicOut });

  $effect(() => {
    if (view.current) count.set(value, { duration: prefersReducedMotion.current ? 0 : 1100 });
  });
</script>

<span class="sr-only">{value}</span>
<span bind:this={element} class="tabular-nums" aria-hidden="true">
  {view.current && !prefersReducedMotion.current ? Math.round(count.current) : value}
</span>
