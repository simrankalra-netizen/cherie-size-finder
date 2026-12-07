// A simple "slow down" limit per visitor (by internet address), kept in the
// server's memory. It's a basic first line of defence: on Vercel each server
// copy keeps its own count, and counts reset when a copy restarts. The contact
// route also checks the database for repeat messages from the same email
// address, which works across all copies.

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes

/** A limiter that allows `max` attempts per visitor in each `windowMs`. */
export function createLimiter(max: number, windowMs = WINDOW_MS) {
  const recent = new Map<string, number[]>();

  /** Records one attempt for this key. Returns false if it's over the limit. */
  return function allow(key: string, now = Date.now()): boolean {
    const kept = (recent.get(key) ?? []).filter((t) => now - t < windowMs);
    if (kept.length >= max) {
      recent.set(key, kept);
      return false;
    }
    kept.push(now);
    recent.set(key, kept);

    // Keep memory tidy: forget visitors with no recent attempts.
    if (recent.size > 5000) {
      for (const [k, times] of recent) {
        if (times.every((t) => now - t >= windowMs)) recent.delete(k);
      }
    }
    return true;
  };
}

/** The contact form: 5 messages per visitor every 10 minutes. */
export const allowRequest = createLimiter(5);

/** The chat assistant: 30 messages per visitor every 10 minutes. */
export const allowChatMessage = createLimiter(30);

/** The same email may send at most this many messages in the window. */
export const EMAIL_LIMIT = { max: 3, windowMinutes: 10 } as const;

/** The visitor's internet address, as Vercel passes it on. */
export function visitorKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}
