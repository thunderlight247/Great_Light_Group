import { neon } from '@neondatabase/serverless';

export interface Env {
  DATABASE_URL: string;
  /**
   * Secret admin key. Set it with `npx wrangler secret put ADMIN_KEY`.
   * Deleting, approving and verifying reviews only works when the request sends
   * `Authorization: Bearer <ADMIN_KEY>`. If ADMIN_KEY is not set, all admin
   * actions are refused.
   */
  ADMIN_KEY?: string;
}

// Allowed origins — your production domain + local dev
const ALLOWED_ORIGINS = [
  'https://greatlightgroup.com',
  'https://www.greatlightgroup.com',
  // The two division sites (docs/SUBDOMAIN_SPLIT.md)
  'https://software.greatlightgroup.com',
  'https://media.greatlightgroup.com',
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:3002',
];

const MAX_NAME = 80;
const MAX_CITY = 80;
const MAX_PROJECT_TYPE = 120;
const MAX_TAG = 60;
const MAX_COMMENT = 2000;

function corsHeaders(origin: string | null): Record<string, string> {
  const allowed = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function jsonResponse(data: unknown, status = 200, origin: string | null = null): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      ...corsHeaders(origin),
    },
  });
}

/** Compares two strings in constant time so the admin key can't be guessed by timing. */
function safeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  let diff = ab.length ^ bb.length;
  const len = Math.max(ab.length, bb.length);
  for (let i = 0; i < len; i++) {
    diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0);
  }
  return diff === 0;
}

/** Returns an error response if the request isn't from the admin, otherwise null. */
function requireAdmin(request: Request, env: Env, origin: string | null): Response | null {
  const key = env.ADMIN_KEY?.trim();
  if (!key || key.length < 16) {
    return jsonResponse({ error: 'Admin access is not set up on the server' }, 503, origin);
  }
  const header = request.headers.get('Authorization') || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match || !safeEqual(match[1].trim(), key)) {
    return jsonResponse({ error: 'Unauthorized' }, 401, origin);
  }
  return null;
}

let tableReady = false;

// Ensure the reviews table exists and has the moderation columns.
async function ensureTable(sql: ReturnType<typeof neon>): Promise<void> {
  if (tableReady) return;
  await sql`
    CREATE TABLE IF NOT EXISTS reviews (
      id           TEXT        PRIMARY KEY,
      division     TEXT        NOT NULL CHECK (division IN ('software', 'media')),
      name         TEXT        NOT NULL,
      city         TEXT        NOT NULL,
      project_type TEXT        NOT NULL,
      rating       INTEGER     NOT NULL CHECK (rating BETWEEN 1 AND 5),
      comment      TEXT        NOT NULL,
      highlight_tag TEXT,
      helpful_count INTEGER    NOT NULL DEFAULT 0,
      created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      approved     BOOLEAN     NOT NULL DEFAULT FALSE,
      verified     BOOLEAN     NOT NULL DEFAULT FALSE
    )
  `;
  // Reviews that existed before moderation was added were already public and
  // marked verified, so they keep showing exactly as before (DEFAULT TRUE fills
  // existing rows). New reviews are always inserted with FALSE explicitly.
  await sql`ALTER TABLE reviews ADD COLUMN IF NOT EXISTS approved BOOLEAN NOT NULL DEFAULT TRUE`;
  await sql`ALTER TABLE reviews ADD COLUMN IF NOT EXISTS verified BOOLEAN NOT NULL DEFAULT TRUE`;
  await sql`ALTER TABLE reviews ALTER COLUMN approved SET DEFAULT FALSE`;
  await sql`ALTER TABLE reviews ALTER COLUMN verified SET DEFAULT FALSE`;
  tableReady = true;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');

    // ---------- CORS preflight ----------
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    const isPublic = url.pathname === '/reviews';
    const isAdmin = url.pathname === '/admin/reviews';
    if (!isPublic && !isAdmin) {
      return jsonResponse({ error: 'Not found' }, 404, origin);
    }

    // Check the admin key before touching the database.
    if (isAdmin || request.method === 'DELETE') {
      const denied = requireAdmin(request, env, origin);
      if (denied) return denied;
    }

    const sql = neon(env.DATABASE_URL);

    try {
      await ensureTable(sql);

      // =====================================================================
      // Admin routes (all need Authorization: Bearer <ADMIN_KEY>)
      // =====================================================================
      if (isAdmin) {
        // GET /admin/reviews?status=pending|approved|all
        if (request.method === 'GET') {
          const status = url.searchParams.get('status') || 'all';
          const rows = await sql`
            SELECT
              id,
              division,
              name,
              city,
              project_type   AS "projectType",
              rating,
              comment,
              highlight_tag  AS "highlightTag",
              helpful_count  AS "helpfulCount",
              TO_CHAR(created_at, 'YYYY-MM-DD HH24:MI') AS date,
              approved,
              verified
            FROM reviews
            WHERE (${status}::text = 'all')
               OR (${status}::text = 'pending' AND approved = FALSE)
               OR (${status}::text = 'approved' AND approved = TRUE)
            ORDER BY approved ASC, created_at DESC
            LIMIT 500
          `;
          return jsonResponse({ reviews: rows }, 200, origin);
        }

        // PATCH /admin/reviews  { id, approved?, verified? }
        if (request.method === 'PATCH') {
          let body: { id?: string; approved?: unknown; verified?: unknown };
          try {
            body = await request.json();
          } catch {
            return jsonResponse({ error: 'Invalid JSON body' }, 400, origin);
          }
          if (!body.id || typeof body.id !== 'string') {
            return jsonResponse({ error: 'id is required' }, 400, origin);
          }
          const approved = typeof body.approved === 'boolean' ? body.approved : null;
          const verified = typeof body.verified === 'boolean' ? body.verified : null;
          if (approved === null && verified === null) {
            return jsonResponse({ error: 'Send approved and/or verified as true or false' }, 400, origin);
          }
          const rows = await sql`
            UPDATE reviews
            SET approved = COALESCE(${approved}::boolean, approved),
                verified = COALESCE(${verified}::boolean, verified)
            WHERE id = ${body.id}
            RETURNING id, approved, verified
          `;
          if (rows.length === 0) return jsonResponse({ error: 'Review not found' }, 404, origin);
          return jsonResponse({ success: true, review: rows[0] }, 200, origin);
        }

        // DELETE /admin/reviews?id=...
        if (request.method === 'DELETE') {
          const id = url.searchParams.get('id');
          if (!id) return jsonResponse({ error: 'id parameter required' }, 400, origin);
          const rows = await sql`DELETE FROM reviews WHERE id = ${id} RETURNING id`;
          if (rows.length === 0) return jsonResponse({ error: 'Review not found' }, 404, origin);
          return jsonResponse({ success: true, deleted: id }, 200, origin);
        }

        return jsonResponse({ error: 'Method not allowed' }, 405, origin);
      }

      // =====================================================================
      // Public routes
      // =====================================================================

      // ---------- GET /reviews?division=software|media ----------
      // Only reviews the admin has approved are shown.
      if (request.method === 'GET') {
        const division = url.searchParams.get('division');
        if (!division || !['software', 'media'].includes(division)) {
          return jsonResponse({ error: 'division query param must be "software" or "media"' }, 400, origin);
        }

        const rows = await sql`
          SELECT
            id,
            division,
            name,
            city,
            project_type   AS "projectType",
            rating,
            comment,
            highlight_tag  AS "highlightTag",
            helpful_count  AS "helpfulCount",
            TO_CHAR(created_at, 'YYYY-MM-DD') AS date,
            verified
          FROM reviews
          WHERE division = ${division} AND approved = TRUE
          ORDER BY created_at DESC
          LIMIT 200
        `;

        return jsonResponse({ reviews: rows }, 200, origin);
      }

      // ---------- POST /reviews ----------
      // Anyone can submit; the review waits, unapproved and unverified, until the admin approves it.
      if (request.method === 'POST') {
        let body: {
          division?: unknown;
          name?: unknown;
          city?: unknown;
          projectType?: unknown;
          rating?: unknown;
          comment?: unknown;
          highlightTag?: unknown;
        };

        try {
          body = await request.json();
        } catch {
          return jsonResponse({ error: 'Invalid JSON body' }, 400, origin);
        }

        const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
        const division = str(body.division);
        const name = str(body.name);
        const city = str(body.city);
        const comment = str(body.comment);
        const projectType = str(body.projectType) || 'General';
        const highlightTag = str(body.highlightTag) || null;
        const rating = Number(body.rating);

        if (!['software', 'media'].includes(division)) {
          return jsonResponse({ error: 'Invalid division' }, 400, origin);
        }
        if (!name || !city || !comment) {
          return jsonResponse({ error: 'name, city, and comment are required' }, 400, origin);
        }
        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
          return jsonResponse({ error: 'rating must be 1–5' }, 400, origin);
        }
        if (
          name.length > MAX_NAME ||
          city.length > MAX_CITY ||
          projectType.length > MAX_PROJECT_TYPE ||
          (highlightTag?.length ?? 0) > MAX_TAG ||
          comment.length > MAX_COMMENT
        ) {
          return jsonResponse({ error: 'One of the fields is too long' }, 400, origin);
        }

        // The id is always made here, so a visitor can't pick or overwrite one.
        const reviewId = `rev-${division.slice(0, 3)}-${crypto.randomUUID()}`;

        await sql`
          INSERT INTO reviews (id, division, name, city, project_type, rating, comment, highlight_tag, approved, verified)
          VALUES (
            ${reviewId},
            ${division},
            ${name},
            ${city},
            ${projectType},
            ${rating},
            ${comment},
            ${highlightTag},
            FALSE,
            FALSE
          )
        `;

        return jsonResponse({ success: true, id: reviewId, status: 'pending' }, 201, origin);
      }

      // ---------- DELETE /reviews?id=... (admin only, checked above) ----------
      if (request.method === 'DELETE') {
        const id = url.searchParams.get('id');
        if (!id) return jsonResponse({ error: 'id parameter required' }, 400, origin);
        const rows = await sql`DELETE FROM reviews WHERE id = ${id} RETURNING id`;
        if (rows.length === 0) return jsonResponse({ error: 'Review not found' }, 404, origin);
        return jsonResponse({ success: true, deleted: id }, 200, origin);
      }

      // ---------- PATCH /reviews { id } — "helpful" vote on an approved review ----------
      if (request.method === 'PATCH') {
        let body: { id?: unknown };
        try {
          body = await request.json();
        } catch {
          return jsonResponse({ error: 'Invalid JSON body' }, 400, origin);
        }
        if (!body.id || typeof body.id !== 'string') {
          return jsonResponse({ error: 'id is required' }, 400, origin);
        }
        await sql`
          UPDATE reviews
          SET helpful_count = helpful_count + 1
          WHERE id = ${body.id} AND approved = TRUE
        `;
        return jsonResponse({ success: true }, 200, origin);
      }

      return jsonResponse({ error: 'Method not allowed' }, 405, origin);
    } catch (err: unknown) {
      console.error('Worker error:', err);
      return jsonResponse({ error: 'Internal server error' }, 500, origin);
    }
  },
};
