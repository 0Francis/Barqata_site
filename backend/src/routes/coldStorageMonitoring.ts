import { FastifyInstance } from 'fastify';
import { authenticate, requireRole } from '../middleware/auth';
import prisma from '../config/database';
import { Logger } from '../utils/logger';

const DEMO_MODE = true;

// Generate simulated cold storage data for demo
function generateDemoUnits() {
  return [
    {
      id: 'unit-1',
      name: 'Cold Storage Unit A',
      location: 'Main Facility - Section 1',
      capacity: 5000,
      targetTemperature: -18,
      status: 'OPERATIONAL',
      currentTemp: -17.5 + (Math.random() - 0.5) * 2,
      currentHumidity: 85 + (Math.random() - 0.5) * 10
    },
    {
      id: 'unit-2',
      name: 'Cold Storage Unit B',
      location: 'Main Facility - Section 2',
      capacity: 3000,
      targetTemperature: -20,
      status: 'OPERATIONAL',
      currentTemp: -19.8 + (Math.random() - 0.5) * 2,
      currentHumidity: 82 + (Math.random() - 0.5) * 10
    },
    {
      id: 'unit-3',
      name: 'Chiller Unit C',
      location: 'Annex Building',
      capacity: 2000,
      targetTemperature: 4,
      status: Math.random() > 0.9 ? 'ALERT' : 'OPERATIONAL',
      currentTemp: 4.2 + (Math.random() - 0.5) * 3,
      currentHumidity: 90 + (Math.random() - 0.5) * 8
    }
  ];
}

function generateDemoTemperatureLogs(unitId: string, hours: number = 24) {
  const logs = [];
  const now = new Date();
  const targetTemp = unitId === 'unit-3' ? 4 : unitId === 'unit-2' ? -20 : -18;
  
  for (let i = hours - 1; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    const variance = (Math.random() - 0.5) * 3;
    const temperature = Number((targetTemp + variance).toFixed(2));
    const isAlert = Math.abs(temperature - targetTemp) > 2;
    
    logs.push({
      id: `log-${unitId}-${i}`,
      unitId,
      temperature,
      humidity: Number((85 + (Math.random() - 0.5) * 10).toFixed(2)),
      timestamp: timestamp.toISOString(),
      isAlert,
      alertType: isAlert ? (temperature > targetTemp ? 'HIGH' : 'LOW') : null
    });
  }
  
  return logs;
}

function generateDemoAlerts() {
  const alerts = [];
  const now = new Date();
  
  // Generate some random alerts
  if (Math.random() > 0.5) {
    alerts.push({
      id: 'alert-1',
      unitId: 'unit-3',
      unitName: 'Chiller Unit C',
      temperature: 7.5,
      targetTemperature: 4,
      alertType: 'HIGH',
      timestamp: new Date(now.getTime() - 30 * 60 * 1000).toISOString(),
      acknowledged: false
    });
  }
  
  if (Math.random() > 0.7) {
    alerts.push({
      id: 'alert-2',
      unitId: 'unit-1',
      unitName: 'Cold Storage Unit A',
      temperature: -14.2,
      targetTemperature: -18,
      alertType: 'HIGH',
      timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
      acknowledged: true
    });
  }
  
  return alerts;
}

export async function coldStorageMonitoringRoutes(fastify: FastifyInstance) {
  // Get all cold storage units with current status
  fastify.get('/units', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
  }, async (request, reply) => {
    try {
      if (DEMO_MODE) {
        const units = generateDemoUnits();
        return {
          success: true,
          data: units
        };
      }

      const units = await prisma.coldStorageUnit.findMany({
        orderBy: { name: 'asc' }
      });

      return {
        success: true,
        data: units
      };
    } catch (error: any) {
      Logger.error('Failed to fetch cold storage units', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to fetch cold storage units'
      });
    }
  });

  // Get temperature history for a specific unit
  fastify.get('/units/:unitId/history', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
  }, async (request, reply) => {
    try {
      const { unitId } = request.params as { unitId: string };
      const { hours = '24' } = request.query as { hours?: string };
      const numHours = Math.min(parseInt(hours) || 24, 168); // Max 7 days

      if (DEMO_MODE) {
        const logs = generateDemoTemperatureLogs(unitId, numHours);
        return {
          success: true,
          data: logs
        };
      }

      const startTime = new Date();
      startTime.setHours(startTime.getHours() - numHours);

      const logs = await prisma.coldStorageTemperatureLog.findMany({
        where: {
          unitId,
          timestamp: { gte: startTime }
        },
        orderBy: { timestamp: 'asc' }
      });

      return {
        success: true,
        data: logs
      };
    } catch (error: any) {
      Logger.error('Failed to fetch temperature history', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to fetch temperature history'
      });
    }
  });

  // Get active alerts
  fastify.get('/alerts', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
  }, async (request, reply) => {
    try {
      if (DEMO_MODE) {
        const alerts = generateDemoAlerts();
        return {
          success: true,
          data: alerts
        };
      }

      const alerts = await prisma.coldStorageTemperatureLog.findMany({
        where: {
          isAlert: true,
          timestamp: {
            gte: new Date(Date.now() - 24 * 60 * 60 * 1000) // Last 24 hours
          }
        },
        include: {
          unit: true
        },
        orderBy: { timestamp: 'desc' },
        take: 50
      });

      return {
        success: true,
        data: alerts
      };
    } catch (error: any) {
      Logger.error('Failed to fetch alerts', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to fetch alerts'
      });
    }
  });

  // Log temperature reading (for IoT integration)
  fastify.post('/units/:unitId/log', {
    preHandler: DEMO_MODE ? [] : [authenticate],
  }, async (request, reply) => {
    try {
      const { unitId } = request.params as { unitId: string };
      const { temperature, humidity } = request.body as {
        temperature: number;
        humidity?: number;
      };

      if (temperature === undefined) {
        return reply.status(400).send({
          success: false,
          error: 'Temperature is required'
        });
      }

      // Get unit to check target temperature
      const unit = await prisma.coldStorageUnit.findUnique({
        where: { id: unitId }
      });

      if (!unit) {
        return reply.status(404).send({
          success: false,
          error: 'Unit not found'
        });
      }

      // Check if temperature is outside safe range (±3°C from target)
      const deviation = Math.abs(temperature - unit.targetTemperature);
      const isAlert = deviation > 3;
      const alertType = isAlert ? (temperature > unit.targetTemperature ? 'HIGH' : 'LOW') : null;

      const log = await prisma.coldStorageTemperatureLog.create({
        data: {
          unitId,
          temperature: Number(temperature.toFixed(2)),
          humidity: humidity ? Number(humidity.toFixed(2)) : null,
          isAlert,
          alertType
        }
      });

      // Update unit status if alert
      if (isAlert) {
        await prisma.coldStorageUnit.update({
          where: { id: unitId },
          data: { status: 'ALERT' }
        });
        Logger.warn('Cold storage temperature alert', { unitId, temperature, alertType });
      }

      return {
        success: true,
        data: log
      };
    } catch (error: any) {
      Logger.error('Failed to log temperature', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to log temperature'
      });
    }
  });

  // Get overview stats
  fastify.get('/overview', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
  }, async (request, reply) => {
    try {
      if (DEMO_MODE) {
        const units = generateDemoUnits();
        const alerts = generateDemoAlerts();
        
        return {
          success: true,
          data: {
            totalUnits: units.length,
            operationalUnits: units.filter(u => u.status === 'OPERATIONAL').length,
            alertUnits: units.filter(u => u.status === 'ALERT').length,
            totalCapacity: units.reduce((sum, u) => sum + u.capacity, 0),
            activeAlerts: alerts.filter(a => !a.acknowledged).length,
            avgTemperatureDeviation: Number((units.reduce((sum, u) => sum + Math.abs(u.currentTemp - u.targetTemperature), 0) / units.length).toFixed(2))
          }
        };
      }

      const units = await prisma.coldStorageUnit.findMany();
      const recentAlerts = await prisma.coldStorageTemperatureLog.count({
        where: {
          isAlert: true,
          timestamp: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
        }
      });

      return {
        success: true,
        data: {
          totalUnits: units.length,
          operationalUnits: units.filter(u => u.status === 'OPERATIONAL').length,
          alertUnits: units.filter(u => u.status === 'ALERT').length,
          totalCapacity: units.reduce((sum, u) => sum + u.capacity, 0),
          activeAlerts: recentAlerts
        }
      };
    } catch (error: any) {
      Logger.error('Failed to fetch overview', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to fetch overview'
      });
    }
  });
}
