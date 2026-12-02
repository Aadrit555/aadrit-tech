/**
 * In-memory sliding window rate limiter to protect endpoints from brute force and DoS.
 */

const CLEANUP_INTERVAL_MS = 5 * 60 * 1000;
const STALE_RECORD_AGE_MS = 15 * 60 * 1000;
const hitMap = new Map<string, number[]>();
let lastCleanup = 0;

function pruneStaleRecords(now: number) {
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return;
  lastCleanup = now;
  for (const [key, timestamps] of hitMap.entries()) {
    const recent = timestamps.filter((ts) => now - ts < STALE_RECORD_AGE_MS);
    if (recent.length === 0) {
      hitMap.delete(key);
    } else if (recent.length !== timestamps.length) {
      hitMap.set(key, recent);
    }
  }
}

export function checkRateLimit(
  identifier: string,
  limit: number = 10,
  windowMs: number = 60000
): { allowed: boolean; remaining: number; resetTime: number } {
  const now = Date.now();
  pruneStaleRecords(now);
  // Filter out timestamps older than the sliding window
  const timestamps = (hitMap.get(identifier) ?? []).filter((ts) => now - ts < windowMs);

  if (timestamps.length >= limit) {
    hitMap.set(identifier, timestamps);
    return {
      allowed: false,
      remaining: 0,
      resetTime: timestamps[0] + windowMs,
    };
  }

  timestamps.push(now);
  hitMap.set(identifier, timestamps);
  return {
    allowed: true,
    remaining: limit - timestamps.length,
    resetTime: now + windowMs,
  };
}

