# DigiPro Outsourcing Limited

The public company website is built with Astro and Tailwind CSS. Company content lives in `src/content/company.ts`. The homepage and inquiry confirmation use a shared Astro layout.

## Development

```sh
bun install --frozen-lockfile
bun run dev --background
bun run build
```

Build output is in `dist/`. Manage the background development server with `bun run astro dev status`, `bun run astro dev logs`, and `bun run astro dev stop`.

## Inquiry form

The form is configured for Netlify Forms. If deploying to Netlify, enable form detection before deploying the static build. In the Netlify dashboard, configure notifications for the `inquiry` form and verify delivery with a test inquiry. Local development validates form fields and displays a preview message.

The favicon and masthead mark come from the [DigiPro Global website](https://digipro-global.com/). The Source Serif 4 font license is included in `public/fonts/`.
