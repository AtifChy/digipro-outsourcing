<script lang="ts">
  import { Button } from "$lib/components/ui/button";
  import { Input } from "$lib/components/ui/input";
  import { Textarea } from "$lib/components/ui/textarea";
  import { ArrowUpRight } from "@lucide/svelte";
  import { cn } from "cn";

  const field = cn(
    "mt-2 rounded-2xl border-input bg-background text-base font-normal caret-brand-ink user-invalid:border-destructive user-invalid:outline-destructive focus-visible:border-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink dark:bg-background",
  );
</script>

<form
  name="inquiry"
  method="POST"
  action="/api/inquiry.php"
  class="grid gap-5 rounded-2xl bg-card p-6 text-foreground shadow-panel sm:p-9"
  aria-labelledby="inquiry-title"
>
  <h3 id="inquiry-title" class="text-3xl font-bold">Send an inquiry</h3>
  <label hidden>Leave blank <input name="bot-field" tabindex="-1" autocomplete="off" /></label>
  <div class="grid gap-5 sm:grid-cols-2">
    <label class="font-semibold">
      Full name
      <Input
        class="{field} h-11"
        name="name"
        autocomplete="name"
        maxlength={120}
        required
        pattern=".*\S.*"
        title="Enter your name using more than just spaces."
      />
    </label>
    <label class="font-semibold">
      Email address
      <Input
        class="{field} h-11"
        type="email"
        name="email"
        autocomplete="email"
        maxlength={254}
        required
      />
    </label>
  </div>
  <label class="font-semibold">
    Company <span class="font-normal text-copy">(optional)</span>
    <Input class="{field} h-11" name="company" autocomplete="organization" maxlength={180} />
  </label>
  <label class="font-semibold">
    How can we help?
    <Textarea
      class="{field} min-h-32"
      name="message"
      rows={5}
      maxlength={3000}
      required
      oninput={(event) => {
        const field = event.currentTarget;
        field.setCustomValidity(
          field.value.trim() ? "" : "Please describe the work you need help with.",
        );
      }}
    />
  </label>
  <Button
    type="submit"
    class="h-12 gap-4 justify-self-start px-6 text-base font-semibold shadow-md hover:bg-primary hover:brightness-90"
  >
    Send inquiry <ArrowUpRight />
  </Button>
</form>
