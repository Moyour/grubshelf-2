# grubshelf marketing site

Next.js 15 marketing site for [grubshelf.app](https://grubshelf.app) — pantry tracking, expiry reminders, and shopping lists.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3011](http://localhost:3011).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server on port 3011 |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm test` | Unit tests (Vitest) |

## Environment

Copy `.env.example` to `.env.local` for local newsletter signups:

- `NEXT_PUBLIC_SITE_URL` — canonical URL (defaults to `https://grubshelf.app` in metadata)
- `BUTTONDOWN_API_KEY` — required for `/api/newsletter`
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` — optional analytics

See [docs/DEPLOY.md](docs/DEPLOY.md) for Vercel production setup.

## Project layout

- `src/app/` — routes (home, privacy, terms, API, sitemap)
- `src/components/marketing/` — homepage sections
- `src/lib/` — shared content (FAQs, pricing tiers, nav)
- `section-*.jsx` / `GrubShelf Landing Page.html` — legacy static preview (not used in production)

## Deploy

Production deploys via Vercel from this repo. After deploy, smoke-test waitlist signup, legal pages, and `sitemap.xml` per `docs/DEPLOY.md`.
