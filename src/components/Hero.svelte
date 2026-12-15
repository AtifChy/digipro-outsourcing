<script lang="ts">
  import { Button } from "$lib/components/ui/button";
  import ScrollProgress from "$lib/components/ui/ScrollProgress.svelte";
  import * as Sheet from "$lib/components/ui/sheet";
  import {
    ArrowRight,
    ArrowUp,
    ChevronLeft,
    ChevronRight,
    ArrowUpRight,
    Menu,
    Mouse,
    Sun,
    Moon,
  } from "@lucide/svelte";
  import { motion } from "motion-sv";
  import { onMount } from "svelte";
  import { prefersReducedMotion } from "svelte/motion";

  import Wordmark from "./Wordmark.svelte";

  const links = [
    ["Home", "home"],
    ["Services", "services"],
    ["Why DigiPro", "why"],
    ["About Us", "about"],
  ];
  const slides = [
    {
      image: "towers",
      label: "Business Process Outsourcing",
      title: "Your operations,\nin expert hands",
      description:
        "DigiPro helps businesses scale with outsourced finance, accounting, compliance and technology services.",
      action: "Explore Services",
      target: "services",
    },
    {
      image: "office",
      label: "Finance & Accounting",
      title: "From first invoice\nto final report",
      description:
        "Our accountants manage payments, receivables and reconciliations through to month-end close and reporting.",
      action: "Our Expertise",
      target: "services",
    },
    {
      image: "meeting",
      label: "Our Team",
      title: "Local expertise,\nglobal experience",
      description:
        "Based in Bangladesh, our team of 50+ professionals works under the guidance of qualified accountants.",
      action: "Meet DigiPro",
      target: "about",
    },
  ];
  let current = $state(0);
  let open = $state(false);
  let dark = $state(false);
  let hero: HTMLElement;
  let previousY = 0;
  let scrolled = $state(false);
  let hideNav = $state(false);
  let showTop = $state(false);
  let activeSection = $state("home");
  let navigationTimer: ReturnType<typeof setTimeout> | undefined;

  // Keep the header visible until the anchor scroll settles. Every scroll event
  // extends the window, so this covers smooth scrolling as well as jumps.
  function followNavLink() {
    open = false;
    startNavigation();
  }

  function startNavigation() {
    hideNav = false;
    clearTimeout(navigationTimer);
    navigationTimer = setTimeout(() => (navigationTimer = undefined), 150);
  }

  function updateNavigation() {
    const y = Math.max(0, window.scrollY);
    scrolled = y > 8;
    if (navigationTimer !== undefined) startNavigation();
    else if (y < 96 || y < previousY) hideNav = false;
    else if (y > previousY) hideNav = true;
    previousY = y;
    showTop = y >= hero.offsetHeight;
    const marker = window.innerHeight * 0.3;
    activeSection =
      ["contact", "about", "why", "services"].find(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= marker,
      ) ?? "home";
  }

  onMount(() => {
    dark = document.documentElement.classList.contains("dark");
    previousY = window.scrollY;
    updateNavigation();
    window.addEventListener("scroll", updateNavigation, { passive: true });

    // The received page hands off the section it was heading for; follow it
    // here so the arrival scrolls like a nav link instead of jumping.
    const scrollTarget = document.documentElement.dataset.scrollTarget;
    if (scrollTarget) {
      delete document.documentElement.dataset.scrollTarget;
      const section = document.getElementById(scrollTarget);
      if (section) {
        history.replaceState(null, "", `#${scrollTarget}`);
        startNavigation();
        requestAnimationFrame(() => {
          section.scrollIntoView({
            behavior: prefersReducedMotion.current ? "auto" : "smooth",
            block: "start",
          });
        });
      }
    }

    return () => {
      clearTimeout(navigationTimer);
      window.removeEventListener("scroll", updateNavigation);
    };
  });
  function toggleTheme() {
    dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("digipro-theme", dark ? "dark" : "light");
    } catch {
      // The theme still works when browser storage is disabled.
    }
  }
  let hidden = $state(false);
  let reading = $state(false);
  let touch = $state<Touch>();
  let playing = $derived(!prefersReducedMotion.current && !hidden && !open && !reading && !touch);
  const slideDuration = 6000;

  $effect(() => {
    if (!playing) return;
    const next = (current + 1) % slides.length;
    const timer = setTimeout(() => (current = next), slideDuration);
    return () => clearTimeout(timer);
  });

  function move(step: number) {
    current = (current + step + slides.length) % slides.length;
  }

  function finishSwipe(event: TouchEvent) {
    if (!touch) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touch.clientX;
    const dy = end.clientY - touch.clientY;
    touch = undefined;
    if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) move(dx < 0 ? 1 : -1);
  }
</script>

<svelte:document onvisibilitychange={() => (hidden = document.hidden)} />
<ScrollProgress />

<section
  bind:this={hero}
  id="home"
  aria-label="DigiPro highlights"
  aria-roledescription="carousel"
  class="group/hero relative isolate z-20 flex min-h-[clamp(690px,85svh,940px)] flex-col overflow-hidden bg-midnight pt-23.75 text-white before:absolute before:inset-0 before:-z-1 before:bg-hero max-[901px]:pt-19.25 max-[901px]:before:bg-hero-compact max-[621px]:min-h-[max(660px,88svh)]"
  ontouchstart={(event) => (touch = event.touches.length === 1 ? event.touches[0] : undefined)}
  ontouchend={finishSwipe}
  ontouchcancel={() => (touch = undefined)}
>
  {#each slides as item, i}
    <img
      class="absolute inset-y-0 left-[17%] -z-2 h-full w-[88%] scale-[1.045] object-cover opacity-0 motion-safe:transition-[opacity,scale] motion-safe:duration-700 motion-safe:ease-out max-[901px]:left-0 max-[901px]:w-full dark:brightness-75 data-active:scale-100 data-active:opacity-100"
      data-active={i === current}
      src="/{item.image}.webp"
      alt=""
      fetchpriority={i === 0 ? "high" : "low"}
    />
  {/each}
  <header
    class="fixed inset-x-0 top-0 z-10 border-b border-white/20 bg-midnight/50 shadow-md backdrop-blur-md backdrop-saturate-150 transition-[translate,background-color,box-shadow] duration-200 data-[concealed=true]:not-has-focus-visible:pointer-events-none data-[concealed=true]:not-has-focus-visible:-translate-y-[calc(100%+2rem)] data-[scrolled=true]:bg-midnight/90 data-[scrolled=true]:shadow-navbar data-[scrolled=true]:backdrop-blur-xl"
    data-scrolled={scrolled}
    data-concealed={hideNav && !open}
  >
    <div
      class="wrap flex items-center justify-between transition-[height] duration-200 {scrolled
        ? 'h-19'
        : 'h-23.5 max-[901px]:h-19'}"
    >
      <Wordmark onclick={followNavLink} href="#home" />
      <nav class="flex items-center gap-[clamp(24px,3.3vw,60px)] font-semibold max-[901px]:hidden">
        {#each links as [name, id]}
          <a
            class="relative py-2.5 transition-colors after:absolute after:inset-x-0 after:bottom-px after:h-0.5 after:scale-x-0 after:bg-aqua after:transition-transform after:duration-250 hover:text-aqua hover:after:scale-x-100 aria-[current=location]:after:scale-x-100"
            href="#{id}"
            aria-current={activeSection === id ? "location" : undefined}
            onclick={followNavLink}
          >
            {name}
          </a>
        {/each}
      </nav>
      <div class="flex items-center gap-3 max-[901px]:ml-auto max-[901px]:gap-1.5">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Dark mode"
          aria-pressed={dark}
          title={dark ? "Use light mode" : "Use dark mode"}
          class="size-11 bg-white/10 text-white hover:bg-white hover:text-midnight focus-visible:outline-white dark:hover:bg-white"
          onclick={toggleTheme}
        >
          {#if dark}<Sun class="size-5" />{:else}<Moon class="size-5" />{/if}
        </Button>
        <Button
          href="#contact"
          variant="outline"
          class="h-11 gap-3 border-white/70 bg-midnight/30 px-5 text-base font-semibold text-white hover:bg-white hover:text-midnight focus-visible:outline-white max-[621px]:gap-1 max-[621px]:px-3 max-[621px]:text-sm max-[400px]:hidden"
          onclick={followNavLink}
        >
          Get in Touch <ArrowUpRight class="size-5 max-[421px]:hidden" />
        </Button>
      </div>
      <Sheet.Root bind:open>
        <Sheet.Trigger
          class="-mr-2 ml-1 hidden size-11 shrink-0 place-items-center max-[901px]:grid"
          aria-label="Menu"
        >
          <Menu />
        </Sheet.Trigger>
        <Sheet.Content class="overflow-y-auto px-6 py-8">
          <Sheet.Title class="flex items-center gap-2 text-xl font-extrabold">
            <img src="/digipro.svg" alt="" width="32" height="32" /> DigiPro
          </Sheet.Title>
          <Sheet.Description class="sr-only">Site navigation</Sheet.Description>
          <div class="mt-10 flex flex-col">
            {#each [...links, ["Get in Touch", "contact"]] as [name, id]}
              <a
                class="flex items-center justify-between border-b py-5 text-lg font-semibold hover:text-brand-ink"
                href="#{id}"
                onclick={followNavLink}
              >
                {name}<ArrowRight size={18} />
              </a>
            {/each}
          </div>
        </Sheet.Content>
      </Sheet.Root>
    </div>
  </header>
  <div
    class="wrap grid flex-1 content-center py-17.5 max-[621px]:py-12"
    aria-live={playing ? "off" : "polite"}
  >
    {#each slides as slide, i}
      <div class="col-start-1 row-start-1" class:invisible={i !== current} inert={i !== current}>
        <!-- Adapted from https://sv-animations.vercel.app/r/blur-fade.json -->
        <motion.div
          initial={false}
          animate={i === current || prefersReducedMotion.current
            ? { opacity: 1, y: 0, filter: "blur(0px)" }
            : { opacity: 0, y: 12, filter: "blur(4px)" }}
          transition={{
            duration: i === current && !prefersReducedMotion.current ? 0.5 : 0,
            ease: "easeOut",
          }}
        >
          <p
            class="flex items-center gap-3.5 text-[13px] font-bold tracking-[.15em] text-sky-100 uppercase max-[621px]:gap-2 max-[621px]:text-[11px] max-[621px]:tracking-widest"
          >
            <span class="h-0.5 w-10 bg-aqua max-[621px]:w-6"></span>{slide.label}
          </p>
          <h1
            class="my-6 text-hero font-bold tracking-tight whitespace-pre-line max-[621px]:my-5 max-[621px]:text-[10.5vw]"
          >
            {slide.title}<span class="text-aqua">.</span>
          </h1>
          <p
            class="w-[44vw] max-w-135 text-[clamp(17px,1.38vw,21px)] leading-relaxed text-slate-50 max-[901px]:w-[70vw] max-[621px]:w-full max-[621px]:text-base"
          >
            {slide.description}
          </p>
          <Button
            class="mt-8 h-14 gap-5 bg-aqua px-7 text-base font-bold text-midnight shadow-lg shadow-midnight/40 hover:bg-cyan-200 focus-visible:outline-white"
            href="#{slide.target}"
            onclick={followNavLink}
            onfocus={() => (reading = true)}
            onblur={() => (reading = false)}
          >
            {slide.action}
            <ArrowRight class="size-5" />
          </Button>
        </motion.div>
      </div>
    {/each}
  </div>
  {#each [-1, 1] as step}
    <Button
      variant="outline"
      size="icon"
      class="pointer-events-none absolute top-[calc(50%-22px)] size-11 border-white/60 bg-white/10 text-white opacity-0 backdrop-blur-md group-hover/hero:pointer-events-auto group-hover/hero:opacity-100 hover:bg-white hover:text-midnight focus-visible:pointer-events-auto focus-visible:opacity-100 focus-visible:outline-white max-[901px]:top-auto max-[901px]:bottom-4.5 {step <
      0
        ? 'left-[calc(3.5%-22px)] max-[901px]:left-[7%]'
        : 'right-[calc(3.5%-22px)] max-[901px]:right-[7%]'}"
      aria-label={step < 0 ? "Previous slide" : "Next slide"}
      onclick={() => move(step)}
    >
      {#if step < 0}<ChevronLeft class="size-5" />{:else}<ChevronRight class="size-5" />{/if}
    </Button>
  {/each}
  <div
    class="wrap flex items-center gap-3 pb-10 text-sm font-semibold tabular-nums max-[901px]:justify-center max-[621px]:gap-2 max-[621px]:pb-8"
  >
    <span>0{current + 1}</span>
    <div class="h-0.5 w-28 bg-white/40 max-[621px]:w-[24vw]">
      <div
        class="h-full w-1/3 bg-aqua transition-transform duration-500"
        style:transform="translateX({current * 100}%)"
      ></div>
    </div>
    <span class="text-sky-100">03</span>
    <a
      class="ml-auto flex items-center gap-2.5 text-white hover:text-aqua max-[901px]:hidden"
      href="#services"
      onclick={followNavLink}
    >
      <Mouse size={20} strokeWidth={1.6} /> Scroll to explore
    </a>
  </div>
</section>

{#if showTop && !open}
  <Button
    href="#home"
    size="icon"
    class="fixed right-[clamp(16px,2.5vw,40px)] bottom-[calc(clamp(16px,2.5vw,40px)+env(safe-area-inset-bottom))] z-30 size-12 rounded-full border-white/30 bg-sky-700 text-white shadow-lg hover:bg-sky-800 focus-visible:outline-white motion-safe:animate-appear"
    aria-label="Back to top"
    title="Back to top"
    onclick={followNavLink}
  >
    <ArrowUp class="size-5" />
  </Button>
{/if}
