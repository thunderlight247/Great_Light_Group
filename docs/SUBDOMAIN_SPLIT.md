# Moving software and media to their own subdomains

Goal: `software.greatlightgroup.com` and `media.greatlightgroup.com`, with
`greatlightgroup.com` kept as the gateway that links both.

The site is a static export (`output: 'export'` in `next.config.mjs`) built by
Cloudflare Pages, so there is no server to rewrite hosts. Instead there is one Cloudflare
Pages project per host, each building this same repo as a different site.

## How the builds work

`npm run build` runs `scripts/build-site.mjs`, which reads `SITE_DIVISION`:

| `SITE_DIVISION` | Site | What is in it |
| --- | --- | --- |
| *(unset)* or `all` | greatlightgroup.com today | gateway, `/software/*`, `/media/*`, `/admin/reviews`. Same output as a plain `next build`. |
| `software` | software.greatlightgroup.com | software pages at the top level: `/`, `/projects`, `/projects/<id>`, `/services`, `/reviews`, `/developers` |
| `media` | media.greatlightgroup.com | media pages at the top level: `/`, `/services`, `/reviews` (photos and videos stay under `/media/photography` and `/media/video`) |
| `gateway` | greatlightgroup.com after the switch | the gateway page, `/admin/reviews`, and a `_redirects` file that sends old `/software/*` and `/media/*` links to the new hosts |

For a division build the script copies the project into `.site-build/<division>`, turns
`src/app/software` (or `src/app/media`) into a route group so its pages sit at the top
level, leaves out the other division's pages and large files, builds there and copies the
result to `./out`. Nothing in `src/` is changed by a build.

The script sets every `NEXT_PUBLIC_*` address for you from `SITE_ROOT_DOMAIN` (default
`greatlightgroup.com`). Anything you set yourself in Cloudflare wins.

Locally: `npm run build:software`, `npm run build:media`, `npm run build:gateway`,
`npm run build:all`.

### What the code does per site

- **Links:** every software link goes through `sw()` / `SW_ROUTES` and every media link
  through `media()` / `MEDIA_ROUTES` in `src/lib/routes.ts`. Cross-links use
  `SOFTWARE_URL`, `MEDIA_URL` and `GATEWAY_URL`, which become full addresses on the split
  sites.
- **Canonical and sharing links:** `swUrl()` and `mediaUrl()` give each page's full
  address on its own host; `metadataBase` is the host the build is served from.
- **Sitemap and robots:** each site lists only its own pages and points at its own
  `sitemap.xml`.
- **Fonts:** the software site loads only Plus Jakarta Sans and JetBrains Mono (it never
  used Playfair Display), so it is lighter on phones.
- **Review approvals:** `/admin/reviews` stays on the gateway (greatlightgroup.com), the
  only address the reviews service already trusts for admin work. It is not built into
  the software or media sites.
- **Reviews service:** `reviews-worker/src/index.ts` now also allows
  `https://software.greatlightgroup.com` and `https://media.greatlightgroup.com`. It needs
  `npx wrangler deploy` from `reviews-worker/` to take effect.
- **Old paths on the new hosts:** the software site redirects `/software/*` to the same
  page without the prefix, and the media site does the same for `/media`,
  `/media/services` and `/media/reviews`.

## Steps in Cloudflare

1. **Software project.** Workers & Pages → Create → Pages → Connect to Git → this repo.
   - Project name: `greatlightgroup-software` (any free name works)
   - Production branch: `main`
   - Framework preset: None
   - Build command: `npm run build`
   - Build output directory: `out`
   - Environment variable (Production and Preview): `SITE_DIVISION` = `software`
2. **Media project.** Same, with project name `greatlightgroup-media` and
   `SITE_DIVISION` = `media`.
3. **Check the two `*.pages.dev` links** before adding domains. Cross-links on them point
   at the real subdomains, which only work after step 4. The review form there will be
   refused by the reviews service, because preview addresses aren't on its list.
4. **Custom domains.** In each project → Custom domains → Set up a custom domain:
   `software.greatlightgroup.com` on the software project, `media.greatlightgroup.com` on
   the media project. Cloudflare adds the DNS records itself.
5. **Reviews service:** in `reviews-worker/`, run `npx wrangler deploy`.

## Switch-over (only once both subdomains work)

6. Switched on 13 Dec 2026. On Cloudflare Pages (`CF_PAGES=1`) a project with no
   `SITE_DIVISION` now builds the gateway, so the existing greatlightgroup.com project
   (great-light-group) publishes `_redirects` without any setting:
   ```
   /software             https://software.greatlightgroup.com/           301
   /software/*           https://software.greatlightgroup.com/:splat     301
   /projects/*           https://software.greatlightgroup.com/projects/:splat 301
   /gallery/*            https://software.greatlightgroup.com/gallery/:splat  301
   /media/photography/*  https://media.greatlightgroup.com/media/photography/:splat 301
   /media/video/*        https://media.greatlightgroup.com/media/video/:splat 301
   /media                https://media.greatlightgroup.com/              301
   /media/*              https://media.greatlightgroup.com/:splat        301
   ```
   To undo, set `SITE_DIVISION` = `all` on great-light-group and retry the deployment.
7. **Google:** add `software.greatlightgroup.com` and `media.greatlightgroup.com` as
   properties in Search Console and submit each `/sitemap.xml`. Point the Google Business
   Profile website at `https://software.greatlightgroup.com`.
