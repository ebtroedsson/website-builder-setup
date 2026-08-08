const buckets = new Map<string, { count: number; resetAt: number }>();

/**
 * Minimal in-memory fixed-window limiter for single-instance deployments.
 * Swap for a shared store (Redis, etc.) behind a load balancer.
 */
export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (bucket.count >= limit) return false;
  bucket.count += 1;
  return true;
}
