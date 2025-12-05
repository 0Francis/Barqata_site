import { FastifyRequest, FastifyReply } from 'fastify';
import { Logger } from '../utils/logger';

// In-memory rate limit store (fallback when Redis unavailable)
const inMemoryStore = new Map<string, { count: number; resetAt: number }>();

// Rate limit configuration
interface RateLimitConfig {
  limit: number;
  windowSeconds: number;
}

const DEFAULT_LIMITS: Record<string, RateLimitConfig> = {
  auth: { limit: 10, windowSeconds: 60 },      // 10 req/min for auth endpoints
  api: { limit: 100, windowSeconds: 60 },      // 100 req/min for general API
  strict: { limit: 5, windowSeconds: 60 },     // 5 req/min for sensitive operations
};

/**
 * Get client IP from request
 */
function getClientIp(request: FastifyRequest): string {
  const forwarded = request.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') {
    return forwarded.split(',')[0].trim();
  }
  return request.ip || 'unknown';
}

/**
 * In-memory rate limiter (fallback)
 */
async function checkInMemoryLimit(
  key: string,
  limit: number,
  windowSeconds: number
): Promise<{ current: number; limit: number; remaining: number; resetAt: number }> {
  const now = Date.now();
  const entry = inMemoryStore.get(key);
  
  if (!entry || entry.resetAt < now) {
    // New window
    const resetAt = now + windowSeconds * 1000;
    inMemoryStore.set(key, { count: 1, resetAt });
    return { current: 1, limit, remaining: limit - 1, resetAt };
  }
  
  // Increment existing
  entry.count++;
  inMemoryStore.set(key, entry);
  
  return {
    current: entry.count,
    limit,
    remaining: Math.max(limit - entry.count, 0),
    resetAt: entry.resetAt
  };
}

/**
 * Clean up expired entries periodically
 */
function cleanupInMemoryStore(): void {
  const now = Date.now();
  for (const [key, entry] of inMemoryStore.entries()) {
    if (entry.resetAt < now) {
      inMemoryStore.delete(key);
    }
  }
}

// Run cleanup every minute
setInterval(cleanupInMemoryStore, 60000);

/**
 * Rate limit middleware factory
 */
export function createRateLimiter(type: keyof typeof DEFAULT_LIMITS = 'api') {
  const config = DEFAULT_LIMITS[type] || DEFAULT_LIMITS.api;
  
  return async function rateLimitMiddleware(
    request: FastifyRequest,
    reply: FastifyReply
  ): Promise<void> {
    const ip = getClientIp(request);
    const key = `rl:${type}:${ip}`;
    
    try {
      const result = await checkInMemoryLimit(key, config.limit, config.windowSeconds);
      
      // Set rate limit headers
      reply.header('X-RateLimit-Limit', result.limit.toString());
      reply.header('X-RateLimit-Remaining', result.remaining.toString());
      reply.header('X-RateLimit-Reset', Math.ceil(result.resetAt / 1000).toString());
      
      if (result.current > result.limit) {
        const retryAfter = Math.ceil((result.resetAt - Date.now()) / 1000);
        reply.header('Retry-After', retryAfter.toString());
        
        Logger.warn(`Rate limit exceeded for ${ip} on ${type}`, {
          ip,
          type,
          current: result.current,
          limit: result.limit
        });
        
        return reply.status(429).send({
          success: false,
          error: 'Too many requests',
          retryAfter
        });
      }
    } catch (error) {
      // Fail open but log the error
      Logger.error('Rate limiter error', error);
    }
  };
}

/**
 * Pre-configured rate limiters
 */
export const authRateLimiter = createRateLimiter('auth');
export const apiRateLimiter = createRateLimiter('api');
export const strictRateLimiter = createRateLimiter('strict');

/**
 * Get current rate limit stats (for monitoring)
 */
export function getRateLimitStats(): { totalKeys: number; entries: Array<{ key: string; count: number; resetAt: number }> } {
  const entries: Array<{ key: string; count: number; resetAt: number }> = [];
  
  for (const [key, entry] of inMemoryStore.entries()) {
    entries.push({ key, count: entry.count, resetAt: entry.resetAt });
  }
  
  return {
    totalKeys: inMemoryStore.size,
    entries: entries.slice(0, 100) // Limit to 100 entries for monitoring
  };
}
