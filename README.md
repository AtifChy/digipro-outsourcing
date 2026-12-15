# DigiPro Outsourcing Limited

The public company website is built with Astro, Svelte 5 and Tailwind CSS v4. It is a single-page marketing site with an inquiry confirmation page. Sections are Svelte components; shared design tokens, animations and base styles live in `src/styles/global.css`.

## Structure

| Path                               | Purpose                                                                 |
| ---------------------------------- | ----------------------------------------------------------------------- |
| `src/pages/index.astro`            | Homepage shell, theme bootstrapping, section order                      |
| `src/components/`                  | Hero, platform marquee, services, finance, company and inquiry sections |
| `src/pages/inquiry/received.astro` | Thank-you page shown after a successful inquiry                         |
| `src/styles/global.css`            | Tailwind imports, theme tokens, keyframes and base layer                |
| `public/api/`                      | PHPMailer endpoint, Composer manifest, Apache rules                     |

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

| Variable        | Required | Description                                                                                            |
| --------------- | -------- | ------------------------------------------------------------------------------------------------------ |
| `SMTP_HOST`     | yes      | Outgoing SMTP hostname from cPanel's **Email Accounts → Connect Devices**, supplied as a bare hostname |
| `SMTP_PORT`     | yes      | `465` for implicit SSL or `587` for STARTTLS                                                           |
| `SMTP_USER`     | yes      | SMTP login username                                                                                    |
| `SMTP_PASSWORD` | yes      | SMTP login password                                                                                    |
| `SMTP_FROM`     | no       | Sender address; defaults to `SMTP_USER`                                                                |
| `SMTP_TO`       | yes      | Inquiry recipient address                                                                              |

Copy `.env.example` to `.env` and fill in the real values. Locally, place `.env` at the repository root. On cPanel, place `.env` in the directory **above** `public_html`, outside the public document root; the handler resolves that location automatically. Keep `.env` untracked and private. Environment variables configured directly in PHP/cPanel take precedence over values in `.env`.

For local PHP testing in PowerShell, start the server from the repository root after building:

```powershell
bun run build
php -S localhost:8000 -t dist
```

The Astro dev server does not execute PHP. Open the site from the PHP server when testing the inquiry endpoint. Restart PHP after changing environment values.

The PHP host must serve the built site (the contents of `dist/`) as its document root and have PHP with OpenSSL plus the included `api/vendor/` dependencies available. Do not add SMTP values to `PUBLIC_` variables or client-side code.

## Deploy to cPanel

On each push to `master`, GitHub Actions installs dependencies, builds the site, and publishes the contents of `dist/` with `.cpanel.yml` to GitHub's `deploy` branch using the built-in `GITHUB_TOKEN`. cPanel pulls that branch on demand and publishes the build to `$HOME/public_html/`.

1. Push the workflow to `master` and wait for a successful run to create the `deploy` branch.
2. In cPanel's **Git™ Version Control**, choose **Create** and turn on **Clone a Repository**. For a public repository, enter `https://github.com/AtifChy/digipro-outsourcing.git` as the clone URL. Set the repository path to `/home/digiproo/repositories/digipro-outsourcing`, outside the document root, and name it `digipro-outsourcing`. For a private repository, use cPanel's SSH clone setup with a read-only GitHub deploy key. [cPanel guide to private repositories](https://docs.cpanel.net/knowledge-base/web-services/guide-to-git-set-up-access-to-private-repositories/)
3. Open **Manage** for the repository, set **Checked-Out Branch** to `deploy`, and click **Update**. Confirm the domain's document root is `public_html` and place the SMTP `.env` one directory above it. Use the outgoing SMTP hostname and port from **Email Accounts → Connect Devices** for the mailbox you use as `SMTP_USER`. [cPanel mail client settings](https://docs.cpanel.net/cpanel/email/set-up-mail-client/)
4. After a successful GitHub Actions run, open **Pull or Deploy**, click **Update from Remote**, then click **Deploy HEAD Commit**. The deployment copies the tracked build files, including `api/.htaccess`, and leaves existing files that are absent from the build in place. After the first deploy, open the site and submit a test inquiry. [cPanel guide to pull deployment](https://docs.cpanel.net/knowledge-base/web-services/guide-to-git-set-up-deployment/)

The favicon and masthead mark come from the [DigiPro Global website](https://digipro-global.com/). Body and heading text uses the variable Source Sans 3 font from `@fontsource-variable/source-sans-3`, which is covered by the SIL Open Font License.
