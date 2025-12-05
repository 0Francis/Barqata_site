import prisma from '../config/database';
import { Logger } from '../utils/logger';

export class CacheService {
  /**
   * Set a cache value with TTL
   */
  async set(key: string, value: string, ttlSeconds: number = 3600): Promise<void> {
    const expiresAt = new Date(Date.now() + ttlSeconds * 1000);

    await prisma.cache.upsert({
      where: { key },
      update: {
        value,
        expiresAt,
        lastAccessedAt: new Date()
      },
      create: {
        key,
        value,
        expiresAt,
        lastAccessedAt: new Date()
      }
    });

    Logger.debug(`Cache set: ${key} (TTL: ${ttlSeconds}s)`);
  }

  /**
   * Get a cache value (returns null if expired or not found)
   */
  async get(key: string): Promise<string | null> {
    const entry = await prisma.cache.findUnique({
      where: { key }
    });

    if (!entry) {
      return null;
    }

    // Check if expired
    if (entry.expiresAt < new Date()) {
      // Async cleanup - don't await
      this.delete(key).catch(() => {});
      return null;
    }

    // Update last accessed time (async, don't await)
    prisma.cache.update({
      where: { key },
      data: { lastAccessedAt: new Date() }
    }).catch(() => {});

    return entry.value;
  }

  /**
   * Delete a cache entry
   */
  async delete(key: string): Promise<boolean> {
    try {
      await prisma.cache.delete({
        where: { key }
      });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Check if a key exists and is not expired
   */
  async exists(key: string): Promise<boolean> {
    const entry = await prisma.cache.findUnique({
      where: { key },
      select: { expiresAt: true }
    });

    return entry !== null && entry.expiresAt > new Date();
  }

  /**
   * Clean up expired cache entries (for scheduled cleanup)
   */
  async cleanupExpired(batchSize: number = 500): Promise<number> {
    const result = await prisma.cache.deleteMany({
      where: {
        expiresAt: { lt: new Date() }
      }
    });

    if (result.count > 0) {
      Logger.info(`Cache cleanup: deleted ${result.count} expired entries`);
    }

    return result.count;
  }

  /**
   * Get cache statistics
   */
  async getStats(): Promise<{
    totalEntries: number;
    expiredEntries: number;
    oldestEntry: Date | null;
    newestEntry: Date | null;
  }> {
    const now = new Date();

    const [total, expired, oldest, newest] = await Promise.all([
      prisma.cache.count(),
      prisma.cache.count({ where: { expiresAt: { lt: now } } }),
      prisma.cache.findFirst({ orderBy: { createdAt: 'asc' }, select: { createdAt: true } }),
      prisma.cache.findFirst({ orderBy: { createdAt: 'desc' }, select: { createdAt: true } })
    ]);

    return {
      totalEntries: total,
      expiredEntries: expired,
      oldestEntry: oldest?.createdAt || null,
      newestEntry: newest?.createdAt || null
    };
  }

  /**
   * Set JSON value (serialized)
   */
  async setJson<T>(key: string, value: T, ttlSeconds: number = 3600): Promise<void> {
    await this.set(key, JSON.stringify(value), ttlSeconds);
  }

  /**
   * Get JSON value (deserialized)
   */
  async getJson<T>(key: string): Promise<T | null> {
    const value = await this.get(key);
    if (!value) return null;

    try {
      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  }
}

// Singleton instance
export const cacheService = new CacheService();
