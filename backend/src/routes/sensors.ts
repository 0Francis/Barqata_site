import { FastifyInstance } from 'fastify';
import { SensorController } from '../controllers/SensorController';
import { authenticate, requireRole } from '../middleware/auth';

const sensorController = new SensorController();

export async function sensorRoutes(fastify: FastifyInstance) {
  // All authenticated users can access these
  fastify.get('/', {
    preHandler: authenticate,
    handler: sensorController.getAllSensors.bind(sensorController)
  });

  fastify.get('/:id', {
    preHandler: authenticate,
    handler: sensorController.getSensorById.bind(sensorController)
  });

  fastify.get('/:id/readings', {
    preHandler: authenticate,
    handler: sensorController.getSensorReadings.bind(sensorController)
  });

  // Farmer-only routes
  fastify.post('/', {
    preHandler: [authenticate, requireRole('FARMER')],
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