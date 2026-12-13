# Reviews API (Cloudflare Worker)

Stores client reviews for greatlightgroup.com in Neon Postgres.

## Who can do what

- **Anyone:** read approved reviews (`GET /reviews?division=software|media`), send a new review (`POST /reviews`), and mark an approved review helpful (`PATCH /reviews`).
- **Admin only** (needs `Authorization: Bearer <ADMIN_KEY>`):
  - `GET /admin/reviews?status=pending|approved|all` — list reviews, including ones waiting for approval.
  - `PATCH /admin/reviews` with `{ "id": "...", "approved": true|false, "verified": true|false }` — approve, hide, verify or un-verify.
  - `DELETE /admin/reviews?id=...` (or the older `DELETE /reviews?id=...`) — delete a review.

New reviews are saved with `approved = false` and `verified = false`, so they don't show on the site until the admin approves them. Reviews that existed before this change keep showing as approved and verified.

The website page **/admin/reviews** is a simple screen for these admin actions. It asks for the admin key and keeps it only in that browser tab.

## Setup and deploy

From this folder (`reviews-worker`):

```bash
npm install
npx wrangler secret put ADMIN_KEY   # paste a long random key (at least 16 characters)
npx wrangler deploy
```

`DATABASE_URL` must already be set as a secret (`npx wrangler secret put DATABASE_URL`). If `ADMIN_KEY` is missing or shorter than 16 characters, every admin action is refused.

A good way to make a key: `openssl rand -base64 32`.

## Automatic deploys

Cloudflare Workers Builds deploys this Worker whenever `main` changes (root directory `reviews-worker`, deploy command `npx wrangler deploy`, no build command). Running `npx wrangler deploy` by hand still works too.
