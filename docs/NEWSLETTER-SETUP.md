# Newsletter setup (Buttondown)

GrubShelf uses [Buttondown](https://buttondown.com) for the **From the Shelf** newsletter. The marketing site collects emails; Buttondown stores subscribers and sends issues.

## Architecture

```
Homepage form (#vf-waitlist)
  → POST /api/newsletter
  → Buttondown API (subscribers)
```

Draft issues are pushed from this repo with `scripts/draft-newsletter.mjs`.

## 1. Buttondown account

1. Sign in at [buttondown.com](https://buttondown.com).
2. Create or open your newsletter (username becomes `https://buttondown.com/@yourname`).
3. **Settings → API** — copy your API key.
4. **Settings → Sending** — verify your sending domain or use Buttondown’s default while testing.
5. **Settings → Firewall** — review blocked addresses. Test emails like `test@example.com` are often blocked; use a real inbox for testing.

### Local API key

Add to `.env.local` (never commit this file):

```bash
BUTTONDOWN_API_KEY=your_key_here
```

Restart the dev server after changing env vars.

### Test signup locally

```bash
curl -X POST http://localhost:3010/api/newsletter \
  -H "Content-Type: application/json" \
  -d '{"email":"you@yourdomain.com"}'
```

Expected: `{"ok":true}`. Check **Subscribers** in the Buttondown dashboard.

If you see `Newsletter service is not configured yet`, the API key is missing.

## 2. Production (Vercel)

The site deploys to **Production** on Vercel. The API key must be set there too — `.env.local` is not deployed.

### Option A — Vercel dashboard

1. Open [vercel.com](https://vercel.com) → your **grubshelf-web** project.
2. **Settings → Environment Variables**
3. Add:
   - **Name:** `BUTTONDOWN_API_KEY`
   - **Value:** same key as local
   - **Environments:** Production (and Preview if you want signup on preview URLs)
4. **Redeploy** the latest production deployment (env changes don’t apply to running builds until redeploy).

### Option B — Vercel CLI

```bash
vercel env add BUTTONDOWN_API_KEY production
# paste key when prompted
vercel --prod
```

### Verify production

```bash
curl -X POST https://grubshelf.app/api/newsletter \
  -H "Content-Type: application/json" \
  -d '{"email":"you@yourdomain.com"}'
```

Also set `NEXT_PUBLIC_SITE_URL=https://grubshelf.app` in Vercel if not already (Open Graph / metadata).

## 3. First issue (draft → send)

A welcome issue lives at `emails/sample-first-issue.html`.

Push it to Buttondown as a **draft**:

```bash
node scripts/draft-newsletter.mjs \
  emails/sample-first-issue.html \
  "You're on the GrubShelf list"
```

Then:

1. Open [buttondown.com/emails](https://buttondown.com/emails)
2. Review the draft (preview on mobile + desktop)
3. Send a **test** to yourself
4. When ready, send to all subscribers (or schedule)

### Automate welcome email for new signups

First-time subscribers automatically receive `emails/sample-first-issue.html` when they sign up via the site.

**How it works (already wired in code):**

```
POST /api/newsletter
  → create subscriber (with a one-time welcome_token)
  → send welcome email to that subscriber only
```

No manual send needed. Returning subscribers (`alreadySubscribed`) do not get the welcome email again.

After editing the welcome HTML, redeploy so production serves the updated file.

**Optional: Buttondown automation** (Professional plan — `$29/mo`):

If you upgrade, you can move delivery fully into Buttondown instead of the API route:

```bash
npm run newsletter:setup-welcome
```

This creates an automation triggered on `subscriber.confirmed`. On the free/basic plan the automation stays inactive — the API route above still handles welcome emails.

**Manual dashboard alternative:**

1. [Automations → New](https://buttondown.com/automations/new?trigger=subscriber.confirmed&name=Welcome+sequence)
2. Trigger: **When a subscriber confirms their subscription**
3. Action: **Send an email** → choose your welcome draft → **Immediately**
4. Set automation to **Active** (requires Professional plan)

Verify with a fresh email address (not already on the list).

### Future issues

Copy `emails/newsletter-template.html` or duplicate `sample-first-issue.html`, save as `emails/issue-YYYY-MM.html`, edit content, then run the same script with a new subject line.

## Checklist before launch

- [ ] `BUTTONDOWN_API_KEY` in `.env.local` (dev)
- [ ] `BUTTONDOWN_API_KEY` in Vercel Production
- [ ] Signup tested with a real email on production
- [ ] First issue drafted and test-sent
- [ ] Welcome email sends on first signup (test with a fresh address)
- [ ] Sending domain verified in Buttondown (recommended for deliverability)
- [ ] Privacy page mentions Buttondown (already on `/privacy`)

## Troubleshooting

| Symptom | Fix |
| -------- | ----- |
| `Newsletter service is not configured yet` | Add `BUTTONDOWN_API_KEY` to env; redeploy on Vercel |
| `This subscriber was blocked by your firewall` | Use a real email; adjust Buttondown firewall settings |
| `You're already on the list` | Normal — duplicate signups return success |
| Draft script fails | Confirm key in `.env.local`; check Buttondown API status |
