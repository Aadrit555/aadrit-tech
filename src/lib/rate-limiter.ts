/**
 * In-memory sliding window rate limiter to protect endpoints from brute force and DoS.
 */

const hitMap = new Map<string, number[]>();

// Cleanup stale records periodically (every 5 minutes)
if (typeof setInterval !== "undefined") {
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, timestamps] of hitMap.entries()) {
      const recent = timestamps.filter((ts) => now - ts < 15 * 60 * 1000);
      if (recent.length === 0) {
        hitMap.delete(key);
      } else if (recent.length !== timestamps.length) {
        hitMap.set(key, recent);
      }
    }
  }, 5 * 60 * 1000);
  cleanupTimer.unref?.();
}

export function checkRateLimit(
  identifier: string,
  limit: number = 10,
  windowMs: number = 60000
): { allowed: boolean; remaining: number; resetTime: number } {
  const now = Date.now();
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

