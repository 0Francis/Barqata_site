import { FastifyInstance } from 'fastify';
import { ReportController } from '../controllers/ReportController';
import { authenticate, requireRole } from '../middleware/auth';

// TEMPORARY: Authentication bypass for investor demo. Restore after backend fixes.
const DEMO_MODE = true;

const reportController = new ReportController();

export async function reportRoutes(fastify: FastifyInstance) {
  // Sensor reports
  fastify.get('/sensors', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('FARMER')],
    handler: reportController.getSensorReport.bind(reportController)
  });

  // Export sensor data as CSV
  fastify.get('/sensors/export', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('FARMER')],
    handler: reportController.exportCSV.bind(reportController)
  });

  // Get stats for a specific sensor
  fastify.get('/sensors/:sensorId/stats', {
    preHandler: DEMO_MODE ? [] : [authenticate],
    handler: reportController.getSensorStats.bind(reportController)
  });

  // Cold storage reports
  fastify.get('/cold-storage', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('FARMER')],
    handler: reportController.getColdStorageReport.bind(reportController)
  });

  // Sample user profile (for demo)
  fastify.get('/sample-user', {
    handler: reportController.getSampleUserProfile.bind(reportController)
  });
}
