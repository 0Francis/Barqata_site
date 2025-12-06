import { FastifyInstance } from 'fastify';
import { ColdStorageController } from '../controllers/ColdStorageController';
import { authenticate, requireRole } from '../middleware/auth';

// TEMPORARY: Authentication bypass for investor demo. Restore after backend fixes.
const DEMO_MODE = true;

const coldStorageController = new ColdStorageController();

export async function coldStorageRoutes(fastify: FastifyInstance) {
  // Public routes - pricing and product info
  fastify.get('/pricing', {
    handler: coldStorageController.getPricingTiers.bind(coldStorageController)
  });

  fastify.get('/products', {
    handler: coldStorageController.getProductTypes.bind(coldStorageController)
  });

  fastify.get('/calculate', {
    handler: coldStorageController.calculateCost.bind(coldStorageController)
  });

  // Protected routes - require farmer authentication
  fastify.post('/', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('FARMER')],
    handler: coldStorageController.createBooking.bind(coldStorageController)
  });

  fastify.get('/active', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('FARMER')],
    handler: coldStorageController.getActiveStorage.bind(coldStorageController)
  });

  fastify.get('/all', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('FARMER')],
    handler: coldStorageController.getAllStorage.bind(coldStorageController)
  });

  fastify.get('/:id', {
    preHandler: DEMO_MODE ? [] : [authenticate],
    handler: coldStorageController.getStorageById.bind(coldStorageController)
  });

  fastify.put('/:id', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('FARMER')],
    handler: coldStorageController.updateStorage.bind(coldStorageController)
  });

  fastify.post('/:id/complete', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('FARMER')],
    handler: coldStorageController.completeStorage.bind(coldStorageController)
  });

  fastify.post('/:id/cancel', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('FARMER')],
    handler: coldStorageController.cancelStorage.bind(coldStorageController)
  });

  // Demo route - simulate temperature updates
  fastify.post('/:id/simulate-temp', {
    handler: coldStorageController.simulateTemperature.bind(coldStorageController)
  });
}
