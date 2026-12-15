<script lang="ts">
  // Adapted from https://sv-animations.vercel.app/r/marquee.json
  import { motion } from "motion-sv";
  import { prefersReducedMotion } from "svelte/motion";

  const platforms = [
    ["Oracle", "oracle", 116],
    ["QuickBooks", "quickbooks", 154],
    ["Xero", "xero", 54],
    ["Sage", "sage", 86],
    ["Workday", "workday", 122],
    ["Coupa", "coupa", 124],
    ["ReadSoft Online", "readsoft", 54],
    ["UiPath", "uipath", 48],
  ] as const;
</script>

<section class="bg-platform-wash" aria-labelledby="platform-heading">
  <div
    class="wrap grid grid-cols-[auto_minmax(0,1fr)] items-center gap-[clamp(16px,2vw,36px)] py-[clamp(28px,3.3vw,52px)] max-[760px]:grid-cols-1 max-[760px]:py-6"
  >
    <h2
      id="platform-heading"
      class="max-w-[15ch] text-xl leading-tight font-bold text-balance motion-reduce:max-w-none max-[760px]:max-w-none max-[760px]:text-center max-[760px]:text-[1.1rem]"
    >
      Platforms we work with
    </h2>
    <div
      class="group/marquee flex overflow-hidden mask-[linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)] motion-reduce:mask-none max-[760px]:col-span-full max-[760px]:row-start-2"
    >
      {#each [false, true] as duplicate}
        <ul
          class="flex min-w-full flex-none items-center justify-around gap-(--gap) p-1 px-[calc(var(--gap)/2)] [--gap:clamp(44px,5vw,80px)] group-hover/marquee:paused group-active/marquee:paused motion-safe:animate-marquee motion-reduce:grid motion-reduce:w-full motion-reduce:grid-cols-8 motion-reduce:justify-items-center motion-reduce:gap-6 motion-reduce:p-0 motion-reduce:aria-hidden:hidden motion-reduce:max-[960px]:grid-cols-4"
          aria-hidden={duplicate}
        >
          {#each platforms as [name, file, width]}
            <motion.li
              class="motion-reduce:max-w-full motion-reduce:min-w-0 max-[760px]:motion-safe:max-w-31.5"
              style={{ width: `${width}px` }}
              whileHover={prefersReducedMotion.current ? undefined : { scale: 1.07 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
            >
              {#if file === "quickbooks" || file === "workday"}
                <img
                  class="h-13.5 w-full object-contain max-[760px]:h-11 dark:hidden"
                  src="/platforms/{file}.webp"
                  alt={name}
                />
                <img
                  class="hidden h-13.5 w-full object-contain max-[760px]:h-11 dark:block"
                  src="/platforms/{file}-dark.webp"
                  alt={name}
                />
              {:else}
                <img
                  class="h-13.5 w-full object-contain max-[760px]:h-11"
                  src="/platforms/{file}.webp"
                  alt={name}
                />
              {/if}
            </motion.li>
          {/each}
        </ul>
      {/each}
    </div>
  </div>
</section>
