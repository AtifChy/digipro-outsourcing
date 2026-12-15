<script lang="ts">
  import NumberTicker from "$lib/components/ui/NumberTicker.svelte";
  import { useInView } from "motion-sv";

  const groups = [
    [2, "Fellow CAs", "#9784fa"],
    [1, "ACCA member", "#ffad51"],
    [1, "CISA-certified auditor", "#ef7296"],
    [10, "Part-qualified professional", "#26c9ad"],
    [1, "AFA, MIPA professional", "#5b86fa"],
    [35, "BBA and MBA graduates", "#10aae0"],
  ] as const;
  const total = groups.reduce((sum, [count]) => sum + count, 0);
  const segments = groups.map(([count, label, color], i) => ({
    count,
    label,
    color,
    start: groups.slice(0, i).reduce((sum, [value]) => sum + value, 0),
  }));
  let chart = $state<HTMLDivElement>();
  const view = useInView(
    () => chart!,
    () => ({ once: true }),
  );
</script>

<div class="rounded-panel bg-surface-wash shadow-panel @container" bind:this={chart}>
  <div
    class="grid grid-cols-[39%_1fr] items-center gap-[6%] p-[5.5cqw] @max-[510px]:grid-cols-1 @max-[510px]:gap-4 @max-[510px]:p-6"
  >
    <div
      class="@container relative grid aspect-square place-items-center @max-[510px]:w-[min(180px,100%)] @max-[510px]:justify-self-center"
    >
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        data-entered={view.current}
        class="data-[entered=true]:motion-safe:animate-arrive absolute size-full -rotate-90"
      >
        {#each segments as { count, color, start }}
          <circle
            cx="100"
            cy="100"
            r="88"
            fill="none"
            stroke={color}
            stroke-width="15"
            pathLength={total}
            stroke-dasharray="{count - 0.25} {total}"
            stroke-dashoffset={-start}
          />
        {/each}
      </svg>
      <h3 class="text-copy text-center text-[clamp(14px,8cqw,18px)] font-medium">
        <strong class="text-brand-ink block text-[29cqw] leading-[1.05] tracking-[-.04em]">
          <NumberTicker value={50} />+
        </strong> professionals
      </h3>
    </div>
    <ul class="text-ink-secondary">
      {#each segments as { label, color }}
        <li
          class="[&+li]:border-divider flex items-center gap-2.5 py-2.75 leading-tight @max-[510px]:py-2.25 [&+li]:border-t"
        >
          <span class="size-2.5 flex-none rounded-full" style:background={color}></span>{label}
        </li>
      {/each}
    </ul>
  </div>
</div>
