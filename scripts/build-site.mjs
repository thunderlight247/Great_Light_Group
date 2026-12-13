#!/usr/bin/env node
/**
 * Builds one of the Great Light Group sites from this repo into ./out.
 *
 * Pick the site with SITE_DIVISION (or as the first argument: `node scripts/build-site.mjs media`).
 *
 *   SITE_DIVISION=all      (default locally) the old single site: greatlightgroup.com with
 *                          /software and /media inside it. Same as a plain `next build`.
 *   SITE_DIVISION=software software.greatlightgroup.com (software pages at the top level)
 *   SITE_DIVISION=media    media.greatlightgroup.com (media pages at the top level)
 *   SITE_DIVISION=gateway  greatlightgroup.com as the front door only, plus the
 *                          _redirects file that sends old /software and /media links on
 *
 * Optional: SITE_ROOT_DOMAIN (default greatlightgroup.com). Any NEXT_PUBLIC_* variable
 * you set yourself wins over the defaults below.
 *
 * The site is a static export, so there is no server to rewrite hosts. For a division
 * build this script copies the project into .site-build/<division>, turns that division's
 * folder into a route group so its pages sit at the top level, leaves out the other
 * division's pages and large files, builds there and copies the result to ./out.
 * Nothing in src/ is changed. See docs/SUBDOMAIN_SPLIT.md.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIVISIONS = ['all', 'software', 'media', 'gateway'];

// On Cloudflare Pages (CF_PAGES=1) a project with no SITE_DIVISION builds the
// gateway, so greatlightgroup.com serves the front page and forwards the old
// /software and /media links. The software and media projects set SITE_DIVISION.
const defaultDivision = process.env.CF_PAGES === '1' ? 'gateway' : 'all';
const division = (process.argv[2] || process.env.SITE_DIVISION || defaultDivision).trim().toLowerCase();
if (!DIVISIONS.includes(division)) {
  console.error(`SITE_DIVISION must be one of ${DIVISIONS.join(', ')} (got "${division}")`);
  process.exit(1);
}

const domain = (process.env.SITE_ROOT_DOMAIN || 'greatlightgroup.com').trim();
const GATEWAY = `https://${domain}`;
const SOFTWARE = `https://software.${domain}`;
const MEDIA = `https://media.${domain}`;

/** Environment for each build. "all" sets nothing, so it behaves exactly as before. */
const ENV_DEFAULTS = {
  all: {},
  software: {
    NEXT_PUBLIC_SITE_DIVISION: 'software',
    NEXT_PUBLIC_SITE_URL: SOFTWARE,
    NEXT_PUBLIC_GATEWAY_SITE_URL: GATEWAY,
    NEXT_PUBLIC_GATEWAY_URL: `${GATEWAY}/`,
    NEXT_PUBLIC_SOFTWARE_BASE: '',
    NEXT_PUBLIC_SOFTWARE_SITE_URL: SOFTWARE,
    NEXT_PUBLIC_MEDIA_URL: `${MEDIA}/`,
    NEXT_PUBLIC_MEDIA_SITE_URL: MEDIA,
  },
  media: {
    NEXT_PUBLIC_SITE_DIVISION: 'media',
    NEXT_PUBLIC_SITE_URL: MEDIA,
    NEXT_PUBLIC_GATEWAY_SITE_URL: GATEWAY,
    NEXT_PUBLIC_GATEWAY_URL: `${GATEWAY}/`,
    NEXT_PUBLIC_MEDIA_BASE: '',
    NEXT_PUBLIC_MEDIA_SITE_URL: MEDIA,
    NEXT_PUBLIC_SOFTWARE_URL: `${SOFTWARE}/`,
    NEXT_PUBLIC_SOFTWARE_SITE_URL: SOFTWARE,
  },
  gateway: {
    NEXT_PUBLIC_SITE_DIVISION: 'gateway',
    NEXT_PUBLIC_SITE_URL: GATEWAY,
    NEXT_PUBLIC_GATEWAY_SITE_URL: GATEWAY,
    NEXT_PUBLIC_GATEWAY_URL: '/',
    NEXT_PUBLIC_SOFTWARE_URL: `${SOFTWARE}/`,
    NEXT_PUBLIC_SOFTWARE_SITE_URL: SOFTWARE,
    NEXT_PUBLIC_MEDIA_URL: `${MEDIA}/`,
    NEXT_PUBLIC_MEDIA_SITE_URL: MEDIA,
  },
};

/** What each division build leaves out of src/app and public/. */
const LAYOUT = {
  software: {
    group: 'software', // src/app/software -> src/app/(software)
    removeApp: ['page.tsx', 'media', 'admin'],
    removePublic: ['media'],
  },
  media: {
    group: 'media',
    removeApp: ['page.tsx', 'software', 'admin'],
    removePublic: ['projects', 'gallery'],
  },
  gateway: {
    group: null,
    removeApp: ['software', 'media'],
    removePublic: ['media', 'projects', 'gallery'],
  },
};

/** Redirects written into each division's output as public _redirects. */
const REDIRECTS = {
  gateway: `# Old single-site addresses now live on the division sites.
# Keeps Google results and links shared on WhatsApp working. First match wins.
/software                 ${SOFTWARE}/                             301
/software/*               ${SOFTWARE}/:splat                       301
/projects/*               ${SOFTWARE}/projects/:splat              301
/gallery/*                ${SOFTWARE}/gallery/:splat               301
/media/photography/*      ${MEDIA}/media/photography/:splat        301
/media/video/*            ${MEDIA}/media/video/:splat              301
/media                    ${MEDIA}/                                301
/media/*                  ${MEDIA}/:splat                          301
`,
  software: `# Someone typing the old path on the new host lands on the right page.
/software                 /                                        301
/software/*               /:splat                                  301
`,
  media: `# Someone typing the old path on the new host lands on the right page.
# (Photos and videos stay under /media/photography and /media/video.)
/media                    /                                        301
/media/services           /services                                301
/media/reviews            /reviews                                 301
`,
};

function run(cmd, args, opts) {
  const res = spawnSync(cmd, args, { stdio: 'inherit', ...opts });
  if (res.status !== 0) process.exit(res.status ?? 1);
}

const nextBin = path.join(ROOT_DIR, 'node_modules', '.bin', 'next');
const env = { ...process.env };
for (const [key, value] of Object.entries(ENV_DEFAULTS[division])) {
  if (env[key] === undefined) env[key] = value;
}

if (division === 'all') {
  console.log('Building the single site (greatlightgroup.com with /software and /media).');
  run(nextBin, ['build'], { cwd: ROOT_DIR, env });
  process.exit(0);
}

const stage = path.join(ROOT_DIR, '.site-build', division);
const SKIP = new Set(['node_modules', '.next', 'out', '.git', '.site-build', 'reviews-worker']);

console.log(`Building the ${division} site in ${path.relative(ROOT_DIR, stage)}`);
fs.rmSync(stage, { recursive: true, force: true });
fs.mkdirSync(stage, { recursive: true });
for (const entry of fs.readdirSync(ROOT_DIR)) {
  if (SKIP.has(entry)) continue;
  fs.cpSync(path.join(ROOT_DIR, entry), path.join(stage, entry), { recursive: true });
}
fs.symlinkSync(path.join(ROOT_DIR, 'node_modules'), path.join(stage, 'node_modules'), 'dir');

const appDir = path.join(stage, 'src', 'app');
const layout = LAYOUT[division];
for (const name of layout.removeApp) {
  fs.rmSync(path.join(appDir, name), { recursive: true, force: true });
}
if (layout.group) {
  fs.renameSync(path.join(appDir, layout.group), path.join(appDir, `(${layout.group})`));
}
for (const name of layout.removePublic) {
  fs.rmSync(path.join(stage, 'public', name), { recursive: true, force: true });
}
fs.writeFileSync(path.join(stage, 'public', '_redirects'), REDIRECTS[division]);

run(nextBin, ['build'], { cwd: stage, env });

const outDir = path.join(ROOT_DIR, 'out');
fs.rmSync(outDir, { recursive: true, force: true });
fs.cpSync(path.join(stage, 'out'), outDir, { recursive: true });
console.log(`Done: the ${division} site is in ./out`);
