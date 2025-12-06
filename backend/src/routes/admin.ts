import { FastifyInstance } from 'fastify';
import { AdminController } from '../controllers/AdminController';
import { authenticate, requireRole } from '../middleware/auth';

// TEMPORARY: Authentication bypass for investor demo. Restore after backend fixes.
const DEMO_MODE = true;

const adminController = new AdminController();

export async function adminRoutes(fastify: FastifyInstance) {
  // Admin only routes
  // TEMPORARY: Demo mode - no auth required for read operations
  fastify.get('/analytics', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
    handler: adminController.getAnalytics.bind(adminController)
  });

  fastify.get('/stats', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
    handler: adminController.getSystemStats.bind(adminController)
  });
}