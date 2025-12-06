import { FastifyInstance } from 'fastify';
import { SensorController } from '../controllers/SensorController';
import { authenticate, requireRole } from '../middleware/auth';

// TEMPORARY: Authentication bypass for investor demo. Restore after backend fixes.
const DEMO_MODE = true;

const sensorController = new SensorController();

export async function sensorRoutes(fastify: FastifyInstance) {
  // TEMPORARY: Demo mode - no auth required for read operations
  fastify.get('/', {
    preHandler: DEMO_MODE ? [] : [authenticate],
    handler: sensorController.getAllSensors.bind(sensorController)
  });

  fastify.get('/:id', {
    preHandler: DEMO_MODE ? [] : [authenticate],
    handler: sensorController.getSensorById.bind(sensorController)
  });

  fastify.get('/:id/readings', {
    preHandler: DEMO_MODE ? [] : [authenticate],
    handler: sensorController.getSensorReadings.bind(sensorController)
  });

  // Farmer-only routes
  fastify.post('/', {
    preHandler: DEMO_MODE ? [requireRole('FARMER')] : [authenticate, requireRole('FARMER')],
    handler: sensorController.createSensor.bind(sensorController)
  });

  fastify.put('/:id', {
    preHandler: [authenticate, requireRole('FARMER')],
    handler: sensorController.updateSensor.bind(sensorController)
  });

  fastify.post('/:id/readings', {
    preHandler: [authenticate, requireRole('FARMER')],
    handler: sensorController.addSensorReading.bind(sensorController)
  });
}