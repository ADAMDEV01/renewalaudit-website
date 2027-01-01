import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/**
 * Serverless-friendly rate limiting.
 *
 * Primary: Upstash Redis (REST) — configured via UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN. Works on Vercel/serverless with no extra infra.
 *
 * Fallback: a small in-memory counter so local development works without
 * any configuration. In-memory counters do NOT persist across serverless
 * instances, so configure Upstash in production.
 */

const WINDOW_SECONDS = 60 * 10; // 10 minutes
const MAX_REQUESTS = 5; // submissions per window per IP

let upstashLimiter: Ratelimit | null = null;

const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

if (upstashUrl && upstashToken) {
  upstashLimiter = new Ratelimit({
    redis: new Redis({ url: upstashUrl, token: upstashToken }),
    limiter: Ratelimit.fixedWindow(MAX_REQUESTS, `${WINDOW_SECONDS} s`),
    prefix: "renewalaudit:audit-request",
  });
}

export type RateLimitResult = {
  success: boolean;
  remaining: number;
  /** Seconds until the window resets (best effort). */
  reset: number;
};

/** Fallback used when Upstash is not configured (local development only). */
const memoryBuckets = new Map<string, { count: number; resetAt: number }>();

function memoryLimit(identifier: string): RateLimitResult {
  const now = Date.now();
  const bucket = memoryBuckets.get(identifier);

  if (!bucket || bucket.resetAt <= now) {
    memoryBuckets.set(identifier, {
      count: 1,
      resetAt: now + WINDOW_SECONDS * 1000,
    });
    return { success: true, remaining: MAX_REQUESTS - 1, reset: WINDOW_SECONDS };
  }

  bucket.count += 1;
  const reset = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
  return {
    success: bucket.count <= MAX_REQUESTS,
    remaining: Math.max(0, MAX_REQUESTS - bucket.count),
    reset,
  };
}

/** Occasional cleanup so the fallback map cannot grow without bound. */
function pruneMemory(now: number) {
  if (memoryBuckets.size < 500) return;
  for (const [key, bucket] of memoryBuckets) {
    if (bucket.resetAt <= now) memoryBuckets.delete(key);
  }
}

export async function checkRateLimit(
  identifier: string,
): Promise<RateLimitResult> {
  if (upstashLimiter) {
    try {
      const result = await upstashLimiter.limit(identifier);
      return {
        success: result.success,
        remaining: result.remaining,
        reset: Math.max(1, result.reset),
      };
    } catch (error) {
      // Fail open — a limiter outage should not block genuine requests.
      console.error("Rate limiter error, allowing request:", error);
      return { success: true, remaining: MAX_REQUESTS, reset: 0 };
    }
  }

  pruneMemory(Date.now());
  return memoryLimit(identifier);
}
