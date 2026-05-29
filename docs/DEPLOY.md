# Deploy grubshelf-2 to production

## Prerequisites

- Vercel account linked to the `grubshelf.app` project
- [Buttondown](https://buttondown.com) API key for newsletter signups

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Variable | Value | Notes |
|----------|-------|--------|
| `NEXT_PUBLIC_SITE_URL` | `https://grubshelf.app` | Required for OG, sitemap, canonical URLs |
| `BUTTONDOWN_API_KEY` | *(secret)* | Server-only; required for `/api/newsletter` |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | `grubshelf.app` | Optional; enables Plausible analytics |

## Deploy steps

1. Connect this repo (`grubshelf-2`) to Vercel with root directory `.`
2. Set production env vars above
3. Deploy `main` (or your production branch)
4. Confirm routes:
   - `https://grubshelf.app/` — homepage
   - `https://grubshelf.app/googlebd2d931fe4d4fdbf.html` — Search Console verification
   - `https://grubshelf.app/sitemap.xml`
   - `https://grubshelf.app/landing.html` → redirects to `/`

## Google Search Console

1. Open [Search Console](https://search.google.com/search-console)
2. Verify ownership via HTML file (`googlebd2d931fe4d4fdbf.html`)
3. Submit sitemap: `https://grubshelf.app/sitemap.xml`

## Smoke test after deploy

- Newsletter signup on `/#vf-waitlist`
- `/privacy` and `/terms` load
- Unknown path shows custom 404
- `curl -I https://grubshelf.app/og.png` — file size under ~200 KB
