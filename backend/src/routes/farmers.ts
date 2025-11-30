import { FastifyInstance } from 'fastify';
import { FarmerController } from '../controllers/FarmerController';
import { authenticate, requireRole } from '../middleware/auth';

const farmerController = new FarmerController();

export async function farmerRoutes(fastify: FastifyInstance) {
  // Admin only routes
  fastify.get('/', {
    preHandler: [authenticate, requireRole('ADMIN')],
    handler: farmerController.getAllFarmers.bind(farmerController)
  });

  fastify.get('/:id', {
    preHandler: [authenticate, requireRole('ADMIN')],
    handler: farmerController.getFarmerById.bind(farmerController)
  });

  // Farmer routes
  fastify.get('/me/sensors', {
    preHandler: [authenticate, requireRole('FARMER')],
    handler: farmerController.getMySensors.bind(farmerController)
  });

  fastify.get('/me/stats', {
    preHandler: [authenticate, requireRole('FARMER')],
    handler: farmerController.getMyStats.bind(farmerController)
  });
}