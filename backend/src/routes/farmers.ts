import { FastifyInstance } from 'fastify';
import { FarmerController } from '../controllers/FarmerController';
import { authenticate, requireRole } from '../middleware/auth';

// TEMPORARY: Authentication bypass for investor demo. Restore after backend fixes.
const DEMO_MODE = true;

const farmerController = new FarmerController();

export async function farmerRoutes(fastify: FastifyInstance) {
  // TEMPORARY: Demo mode - no auth required for read operations
  fastify.get('/', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
    handler: farmerController.getAllFarmers.bind(farmerController)
  });

  fastify.get('/:id', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
    handler: farmerController.getFarmerById.bind(farmerController)
  });

  // Farmer routes
  fastify.get('/me/sensors', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('FARMER')],
    handler: farmerController.getMySensors.bind(farmerController)
  });

  fastify.get('/me/stats', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('FARMER')],
    handler: farmerController.getMyStats.bind(farmerController)
  });
}