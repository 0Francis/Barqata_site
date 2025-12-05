import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { CacheService } from '../services/CacheService';
import { RefreshTokenService } from '../services/RefreshTokenService';
import { Logger } from '../utils/logger';

const cacheService = new CacheService();
const refreshTokenService = new RefreshTokenService();

// Simple auth for cron jobs - check for secret header
function verifyCronSecret(request: FastifyRequest, reply: FastifyReply) {
  const cronSecret = process.env.CRON_SECRET;
  const providedSecret = request.headers['x-cron-secret'] || request.headers['authorization']?.replace('Bearer ', '');
  
  if (cronSecret && providedSecret !== cronSecret) {
    return reply.status(401).send({
      success: false,
      error: 'Unauthorized'
    });
  }
}

export async function taskRoutes(fastify: FastifyInstance) {
  // Clean expired cache entries
  fastify.post('/clean-cache', {
    preHandler: verifyCronSecret,
    handler: async (request: FastifyRequest, reply: FastifyReply) => {
      const startTime = Date.now();
      
      try {
        const deletedCount = await cacheService.cleanupExpired(500);
        const duration = Date.now() - startTime;
        
        Logger.info(`Cache cleanup completed: ${deletedCount} entries deleted in ${duration}ms`);
        
        return reply.send({
          success: true,
          data: {
            deletedCount,
            durationMs: duration
          }
        });
      } catch (error: any) {
        Logger.error('Cache cleanup failed', error);
        return reply.status(500).send({
          success: false,
          error: error.message
        });
      }
    }
  });

  // Clean expired refresh tokens
  fastify.post('/clean-tokens', {
    preHandler: verifyCronSecret,
    handler: async (request: FastifyRequest, reply: FastifyReply) => {
      const startTime = Date.now();
      
      try {
        const deletedCount = await refreshTokenService.cleanupExpiredTokens(500);
        const duration = Date.now() - startTime;
        
        Logger.info(`Token cleanup completed: ${deletedCount} tokens deleted in ${duration}ms`);
        
        return reply.send({
          success: true,
          data: {
            deletedCount,
            durationMs: duration
          }
        });
      } catch (error: any) {
        Logger.error('Token cleanup failed', error);
        return reply.status(500).send({
          success: false,
          error: error.message
        });
      }
    }
  });

  // Get cache statistics
  fastify.get('/cache-stats', {
    preHandler: verifyCronSecret,
    handler: async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        const stats = await cacheService.getStats();
        
        return reply.send({
          success: true,
          data: stats
        });
      } catch (error: any) {
        Logger.error('Failed to get cache stats', error);
        return reply.status(500).send({
          success: false,
          error: error.message
        });
      }
    }
  });
}
