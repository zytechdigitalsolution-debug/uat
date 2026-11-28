/**
 * Simple fixed-window, in-memory rate limiter keyed by IP.
 * Note: on serverless hosting each instance keeps its own memory, so this is a
 * best-effort guard against bursts, not a hard global limit.
 */
export interface RateLimiterOptions {
  limit: number;
  windowMs: number;
  maxKeys?: number;
}

export function createRateLimiter({ limit, windowMs, maxKeys = 5000 }: RateLimiterOptions) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return {
    check(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
      // Drop expired entries when the map grows, so memory stays bounded.
      if (hits.size >= maxKeys) {
        for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
        if (hits.size >= maxKeys) hits.clear();
      }
      const entry = hits.get(key);
      if (!entry || entry.resetAt <= now) {
        hits.set(key, { count: 1, resetAt: now + windowMs });
        return { allowed: true, retryAfterSec: 0 };
      }
      entry.count += 1;
      const retryAfterSec = Math.ceil((entry.resetAt - now) / 1000);
      return { allowed: entry.count <= limit, retryAfterSec };
    },
    reset() {
      hits.clear();
    },
  };
}

/** Best-effort client IP from proxy headers (Vercel sets x-forwarded-for). */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim() || "unknown";
  return headers.get("x-real-ip")?.trim() || "unknown";
}
