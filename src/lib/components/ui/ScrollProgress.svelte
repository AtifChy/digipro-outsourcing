<script lang="ts">
  // Adapted from https://sv-animations.vercel.app/r/scroll-progress.json
  import { motion, useScroll } from "motion-sv";
  const scroll = useScroll();
</script>

<motion.div
  aria-hidden="true"
  class="pointer-events-none fixed inset-x-0 top-0 z-40 h-1 origin-left bg-linear-to-r from-sky-600 to-cyan-400 motion-reduce:hidden"
  style={{ scaleX: scroll.scrollYProgress }}
/>
