'use client';

import { useCallback, useEffect, useState } from 'react';
import { CheckCircle, Loader2, LogOut, RefreshCw, ShieldCheck, Star, Trash2, XCircle } from 'lucide-react';
import { REVIEWS_API_URL } from '@/lib/reviews';

interface AdminReview {
  id: string;
  division: 'software' | 'media';
  name: string;
  city: string;
  projectType: string;
  rating: number;
  comment: string;
  highlightTag?: string | null;
  helpfulCount: number;
  date: string;
  approved: boolean;
  verified: boolean;
}

type StatusFilter = 'pending' | 'approved' | 'all';

const KEY_STORAGE = 'glg-reviews-admin-key';

/**
 * Private page for approving, verifying and deleting reviews.
 * Every action is checked by the reviews API against the secret ADMIN_KEY,
 * so this page does nothing for anyone who doesn't have the key.
 * The key is kept only in this browser tab (sessionStorage) and is cleared on sign-out.
 */
export default function ReviewsAdmin() {
  const [adminKey, setAdminKey] = useState('');
  const [keyInput, setKeyInput] = useState('');
  const [status, setStatus] = useState<StatusFilter>('pending');
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem(KEY_STORAGE);
    if (saved) setAdminKey(saved);
  }, []);

  const call = useCallback(
    async (path: string, init: RequestInit = {}) => {
      const res = await fetch(`${REVIEWS_API_URL}${path}`, {
        ...init,
        headers: {
          ...(init.body ? { 'Content-Type': 'application/json' } : {}),
          Authorization: `Bearer ${adminKey}`,
        },
        cache: 'no-store',
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) throw new Error('That admin key is not right. Sign out and enter it again.');
      if (res.status === 503) throw new Error('The admin key is not set up on the reviews server yet.');
      if (!res.ok) throw new Error(data?.error || `Server returned ${res.status}`);
      return data;
    },
    [adminKey]
  );

  const load = useCallback(async () => {
    if (!adminKey) return;
    setLoading(true);
    setError(null);
    try {
      const data = await call(`/admin/reviews?status=${status}`);
      setReviews(Array.isArray(data.reviews) ? data.reviews : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load reviews.');
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }, [adminKey, status, call]);

  useEffect(() => {
    load();
  }, [load]);

  const update = async (id: string, changes: { approved?: boolean; verified?: boolean }) => {
    setBusyId(id);
    setError(null);
    try {
      await call('/admin/reviews', { method: 'PATCH', body: JSON.stringify({ id, ...changes }) });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update the review.');
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (review: AdminReview) => {
    if (!window.confirm(`Delete the review from ${review.name}? This can't be undone.`)) return;
    setBusyId(review.id);
    setError(null);
    try {
      await call(`/admin/reviews?id=${encodeURIComponent(review.id)}`, { method: 'DELETE' });
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete the review.');
    } finally {
      setBusyId(null);
    }
  };

  const signIn = (e: React.FormEvent) => {
    e.preventDefault();
    const k = keyInput.trim();
    if (!k) return;
    sessionStorage.setItem(KEY_STORAGE, k);
    setAdminKey(k);
    setKeyInput('');
  };

  const signOut = () => {
    sessionStorage.removeItem(KEY_STORAGE);
    setAdminKey('');
    setReviews([]);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-glg-bg text-glg-text-primary px-4 py-12 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-serif text-3xl font-bold">Review approvals</h1>
            <p className="text-sm text-glg-text-muted mt-1">
              New reviews stay hidden until you approve them here.
            </p>
          </div>
          {adminKey && (
            <button
              onClick={signOut}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full border border-white/15 hover:bg-white/10"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign out
            </button>
          )}
        </div>

        {!adminKey ? (
          <form onSubmit={signIn} className="rounded-2xl border border-white/10 bg-glg-bg-elevated p-6 space-y-4">
            <label htmlFor="admin-key" className="block text-sm font-semibold">
              Admin key
            </label>
            <input
              id="admin-key"
              type="password"
              autoComplete="off"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              className="w-full rounded-xl bg-black/40 border border-white/15 px-4 py-3 text-sm outline-none focus:border-glg-emerald"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-glg-emerald text-black text-xs font-mono font-bold uppercase tracking-wider"
            >
              Open approvals
            </button>
            <p className="text-xs text-glg-text-muted">
              The key stays in this browser tab only and is removed when you sign out or close the tab.
            </p>
          </form>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2 mb-6 font-mono text-xs">
              {(['pending', 'approved', 'all'] as StatusFilter[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatus(s)}
                  className={`px-4 py-1.5 rounded-full uppercase tracking-wider ${
                    status === s ? 'bg-glg-emerald text-black font-bold' : 'border border-white/15 hover:bg-white/10'
                  }`}
                >
                  {s === 'pending' ? 'Waiting' : s === 'approved' ? 'On the site' : 'All'}
                </button>
              ))}
              <button
                onClick={load}
                className="ml-auto inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/15 hover:bg-white/10"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Refresh
              </button>
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/30 bg-red-950/30 text-red-300 text-sm px-4 py-3 mb-6">
                {error}
              </div>
            )}

            {loading ? (
              <div className="flex justify-center py-16">
                <Loader2 className="w-8 h-8 animate-spin text-glg-emerald" />
              </div>
            ) : reviews.length === 0 ? (
              <p className="text-sm text-glg-text-muted py-10 text-center">
                {status === 'pending' ? 'No reviews are waiting for approval.' : 'No reviews here.'}
              </p>
            ) : (
              <ul className="space-y-4">
                {reviews.map((r) => (
                  <li key={r.id} className="rounded-2xl border border-white/10 bg-glg-bg-elevated p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold">
                          {r.name} <span className="text-glg-text-muted font-normal">· {r.city}</span>
                        </div>
                        <div className="text-xs font-mono text-glg-text-muted mt-1">
                          {r.division} · {r.projectType} · {r.date}
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[...Array(r.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current text-glg-gold" />
                        ))}
                      </div>
                    </div>

                    <p className="text-sm text-glg-text-secondary mt-3 whitespace-pre-line">{r.comment}</p>

                    <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-mono">
                      <span
                        className={`px-2.5 py-1 rounded-full ${
                          r.approved ? 'bg-glg-emerald/15 text-glg-emerald' : 'bg-amber-500/15 text-amber-300'
                        }`}
                      >
                        {r.approved ? 'On the site' : 'Waiting'}
                      </span>
                      {r.verified && (
                        <span className="px-2.5 py-1 rounded-full bg-glg-emerald/15 text-glg-emerald inline-flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> Verified client
                        </span>
                      )}

                      <div className="ml-auto flex flex-wrap gap-2">
                        <button
                          disabled={busyId === r.id}
                          onClick={() => update(r.id, { approved: !r.approved })}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 hover:bg-white/10 disabled:opacity-50"
                        >
                          {r.approved ? <XCircle className="w-3.5 h-3.5" /> : <CheckCircle className="w-3.5 h-3.5" />}
                          {r.approved ? 'Hide' : 'Approve'}
                        </button>
                        <button
                          disabled={busyId === r.id}
                          onClick={() => update(r.id, { verified: !r.verified })}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 hover:bg-white/10 disabled:opacity-50"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          {r.verified ? 'Remove verified' : 'Mark verified'}
                        </button>
                        <button
                          disabled={busyId === r.id}
                          onClick={() => remove(r)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-red-500/40 text-red-300 hover:bg-red-950/40 disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </main>
  );
}
