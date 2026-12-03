// A simple "slow down" limit per visitor (by internet address), kept in the
// server's memory. It's a basic first line of defence: on Vercel each server
// copy keeps its own count, and counts reset when a copy restarts. The route
// also checks the database for repeat messages from the same email address,
// which works across all copies.

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_PER_WINDOW = 5;

const recent = new Map<string, number[]>();

/** Records one attempt for this key. Returns false if it's over the limit. */
export function allowRequest(key: string, now = Date.now()): boolean {
  const kept = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (kept.length >= MAX_PER_WINDOW) {
    recent.set(key, kept);
    return false;
  }
  kept.push(now);
  recent.set(key, kept);

  // Keep memory tidy: forget visitors with no recent attempts.
  if (recent.size > 5000) {
    for (const [k, times] of recent) {
      if (times.every((t) => now - t >= WINDOW_MS)) recent.delete(k);
    }
  }
  return true;
}

/** The same email may send at most this many messages in the window. */
export const EMAIL_LIMIT = { max: 3, windowMinutes: 10 } as const;
