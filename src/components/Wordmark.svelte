<script lang="ts">
  import type { MouseEventHandler } from "svelte/elements";

  let {
    href = "/",
    onclick,
    class: className = "",
  }: {
    href?: string;
    onclick?: MouseEventHandler<HTMLAnchorElement>;
    class?: string;
  } = $props();
</script>

<a
  {href}
  {onclick}
  class="flex items-center gap-2.5 text-[29px] leading-none font-extrabold tracking-tight whitespace-nowrap max-[621px]:gap-1.5 max-[621px]:text-[22px] {className}"
>
  <img src="/digipro.svg" class="size-12 max-[621px]:size-9" alt="" width="48" height="48" />
  <span>
    DigiPro<small
      class="mt-1 block text-[10px] font-semibold tracking-widest uppercase max-[621px]:text-[8px]"
    >
      Outsourcing Limited
    </small>
  </span>
</a>
