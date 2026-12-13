## Agent workflow

plan in sol and deploy luna subagents for implementations.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Styling

Use Tailwind CSS utilities for all site styling. Put utilities in Astro markup and use Tailwind variants for responsive layouts, interaction states, and accessibility. Use arbitrary values or variants when a built-in utility needs a project-specific value or selector.

Keep `src/styles/global.css` for Tailwind and font imports, font registration, shared `@theme` tokens, and shared Tailwind responsive variants. Do not add handwritten selectors, Astro `<style>` blocks, inline styles, or `@apply` wrappers. Reuse repeated markup and utility classes through Astro components.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
