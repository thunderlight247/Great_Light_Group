# Moving software and media to their own subdomains

Goal: `software.greatlightgroup.com` and `media.greatlightgroup.com`, with
`greatlightgroup.com` kept as the gateway that links both.

The site is a static export (`output: 'export'` in `next.config.mjs`) built by
Cloudflare Pages, so there is no server or middleware to rewrite hosts. The simplest
path is one Cloudflare Pages project per host, each building the same repo with
different environment variables.

## Already done in the code (December 2026 redesign)

- Every software link goes through `src/lib/routes.ts` (`sw()`, `SW_ROUTES`,
  `MEDIA_URL`, `GATEWAY_URL`). Nothing else hard-codes `/software`.
- The software pages have their own layout (`src/app/software/layout.tsx`) and theme
  (`.theme-client` / `.theme-dev` in `globals.css`), separate from media and the gateway.

## Steps for the split

1. **Move the software routes to the top level of a software build.** Either:
   - a second Pages project with a build script that copies `src/app/software/*` to
     `src/app/*` before `next build` (keeps one repo), or
   - move the software division into its own folder/app (cleaner long term, more work).
2. **Environment variables for the software project**
   - `NEXT_PUBLIC_SOFTWARE_BASE=""`
   - `NEXT_PUBLIC_SOFTWARE_SITE_URL=https://software.greatlightgroup.com`
   - `NEXT_PUBLIC_MEDIA_URL=https://media.greatlightgroup.com`
   - `NEXT_PUBLIC_GATEWAY_URL=https://greatlightgroup.com`
   The media components still link `/software` and `/` directly; give them the same
   treatment (a `media()` helper) before the split.
3. **DNS (Cloudflare):** add `software` and `media` as custom domains on their Pages
   projects. Cloudflare creates the CNAME records.
4. **Redirects on the main site** (`public/_redirects` on the gateway project):
   ```
   /software            https://software.greatlightgroup.com/            301
   /software/*          https://software.greatlightgroup.com/:splat      301
   /media               https://media.greatlightgroup.com/               301
   /media/*             https://media.greatlightgroup.com/:splat         301
   ```
   These keep old links, Google results and shared WhatsApp links working.
5. **SEO:** update `canonical` and `openGraph.url` in each page's metadata to the new
   host (use `SOFTWARE_SITE_URL`), give each host its own `sitemap.xml` and
   `robots.txt`, and add both subdomains as properties in Google Search Console.
6. **Reviews API:** add `https://software.greatlightgroup.com` and
   `https://media.greatlightgroup.com` to `ALLOWED_ORIGINS` in
   `reviews-worker/src/index.ts`, then `npx wrangler deploy`. Without this the review
   form and the helpful buttons fail on the new hosts.
7. **Admin page:** decide which host keeps `/admin/reviews` (the gateway is simplest).
8. **Fonts:** the root layout loads Playfair Display for media. A software-only build
   can drop it and load only Plus Jakarta Sans and JetBrains Mono, which makes the
   software pages lighter.
9. **Google Business Profile and social links:** point the software listing at
   `software.greatlightgroup.com` once the redirects are live.
