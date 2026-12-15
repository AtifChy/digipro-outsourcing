<script lang="ts">
  import { onMount } from "svelte";
  import { cubicOut } from "svelte/easing";
  import { prefersReducedMotion, tweened } from "svelte/motion";

  // Server-render the tick fully drawn so the confirmation still reads without JS.
  const drawn = tweened(1, { duration: 0 });

  onMount(() => {
    if (prefersReducedMotion.current) return;
    drawn.set(0, { duration: 0 });
    drawn.set(1, { duration: 450, delay: 140, easing: cubicOut });
  });
</script>

<svg
  width="28"
  height="28"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
  class="overflow-visible"
>
  <path d="M20 6 9 17l-5-5" pathLength="1" stroke-dasharray="1" stroke-dashoffset={1 - $drawn} />
</svg>
