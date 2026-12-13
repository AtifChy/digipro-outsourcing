# DigiPro Outsourcing Limited

The public company website is built with Astro and Tailwind CSS. Company content lives in `src/content/company.ts`. The homepage and inquiry confirmation use a shared Astro layout.

## Development

```sh
bun install --frozen-lockfile
composer install --working-dir=public/api --no-dev --optimize-autoloader
bun run dev --background
bun run build
```

PHP dependencies are installed from `public/api/composer.lock` and are excluded from Git. Run Composer install before building so Astro copies `public/api/vendor/` into `dist/api/vendor/`. Build output is in `dist/`. Manage the background development server with `bun run astro dev status`, `bun run astro dev logs`, and `bun run astro dev stop`.

## Inquiry form

The site inquiry endpoint is `public/api/inquiry.php` and sends mail through PHPMailer. It loads environment variables with `vlucas/phpdotenv`. `SMTP_TO` is required; `SMTP_FROM` defaults to `SMTP_USER`.

| Variable | Required | Description |
| --- | --- | --- |
| `SMTP_HOST` | yes | SMTP server hostname |
| `SMTP_PORT` | yes | `465` for implicit SSL or `587` for STARTTLS |
| `SMTP_USER` | yes | SMTP login username |
| `SMTP_PASSWORD` | yes | SMTP login password |
| `SMTP_FROM` | no | Sender address; defaults to `SMTP_USER` |
| `SMTP_TO` | yes | Inquiry recipient address |

Copy `.env.example` to `.env` and fill in the real values. Locally, place `.env` at the repository root. On cPanel, place `.env` in the directory **above** `public_html`, outside the public document root; the handler resolves that location automatically. Keep `.env` untracked and private. Environment variables configured directly in PHP/cPanel take precedence over values in `.env`.

For local PHP testing in PowerShell, start the server from the repository root after building:

```powershell
bun run build
php -S localhost:8000 -t dist
```

The Astro dev server does not execute PHP. Open the site from the PHP server when testing the inquiry endpoint. Restart PHP after changing environment values.

The PHP host must serve the built site (the contents of `dist/`) as its document root and have PHP with OpenSSL plus the included `api/vendor/` dependencies available. On cPanel, upload the build contents to `public_html/`, keep `.env` one directory above it, then send a test inquiry. Do not add SMTP values to `PUBLIC_` variables or client-side code.

The favicon and masthead mark come from the [DigiPro Global website](https://digipro-global.com/). The Source Serif 4 font license is included in `public/fonts/`.
