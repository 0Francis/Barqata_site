import { FastifyInstance } from 'fastify';
import { AdminController } from '../controllers/AdminController';
import { authenticate, requireRole } from '../middleware/auth';

const adminController = new AdminController();

export async function adminRoutes(fastify: FastifyInstance) {
  // Admin only routes
  fastify.get('/analytics', {
    preHandler: [authenticate, requireRole('ADMIN')],
    handler: adminController.getAnalytics.bind(adminController)
  });

  fastify.get('/stats', {
    preHandler: [authenticate, requireRole('ADMIN')],
    handler: adminController.getSystemStats.bind(adminController)
  });
}