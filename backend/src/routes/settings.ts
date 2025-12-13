import { FastifyInstance } from 'fastify';
import { authenticate } from '../middleware/auth';
import prisma from '../config/database';
import { Logger } from '../utils/logger';

const DEMO_MODE = true;

// Default settings for new users
const DEFAULT_SETTINGS = {
  emailNotifications: true,
  smsNotifications: false,
  pushNotifications: true,
  highTempThreshold: 35,
  lowTempThreshold: 5,
  highHumidityThreshold: 90,
  lowHumidityThreshold: 30,
  lowMoistureThreshold: 20,
  highMoistureThreshold: 80,
  lowBatteryThreshold: 15,
  temperatureUnit: 'celsius',
  refreshInterval: 5000,
  showTemperatureWidget: true,
  showHumidityWidget: true,
  showMoistureWidget: true,
  showBatteryWidget: true,
  showAlertsWidget: true,
};

export async function settingsRoutes(fastify: FastifyInstance) {
  // Get farmer settings
  fastify.get('/', {
    preHandler: DEMO_MODE ? [] : [authenticate],
  }, async (request, reply) => {
    try {
      // In demo mode, use a demo user ID
      const userId = DEMO_MODE 
        ? 'demo-user-001' 
        : (request.user?.id || '');

      if (!userId) {
        return reply.status(401).send({
          success: false,
          error: 'User not authenticated'
        });
      }

      // Try to find existing settings
      let settings = await prisma.farmerSettings.findUnique({
        where: { userId }
      });

      // If no settings exist, return defaults (don't create yet)
      if (!settings) {
        return {
          success: true,
          data: {
            userId,
            ...DEFAULT_SETTINGS,
            isDefault: true
          }
        };
      }

      return {
        success: true,
        data: settings
      };
    } catch (error: any) {
      Logger.error('Failed to fetch settings', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to fetch settings'
      });
    }
  });

  // Update farmer settings (upsert)
  fastify.put('/', {
    preHandler: DEMO_MODE ? [] : [authenticate],
  }, async (request, reply) => {
    try {
      const userId = DEMO_MODE 
        ? 'demo-user-001' 
        : (request.user?.id || '');

      if (!userId) {
        return reply.status(401).send({
          success: false,
          error: 'User not authenticated'
        });
      }

      const updateData = request.body as Partial<typeof DEFAULT_SETTINGS>;

      // Validate thresholds
      if (updateData.highTempThreshold !== undefined && updateData.lowTempThreshold !== undefined) {
        if (updateData.highTempThreshold <= updateData.lowTempThreshold) {
          return reply.status(400).send({
            success: false,
            error: 'High temperature threshold must be greater than low temperature threshold'
          });
        }
      }

      // Upsert settings
      const settings = await prisma.farmerSettings.upsert({
        where: { userId },
        update: {
          ...updateData,
          updatedAt: new Date()
        },
        create: {
          userId,
          ...DEFAULT_SETTINGS,
          ...updateData
        }
      });

      Logger.info('Settings updated', { userId });

      return {
        success: true,
        data: settings,
        message: 'Settings updated successfully'
      };
    } catch (error: any) {
      Logger.error('Failed to update settings', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to update settings'
      });
    }
  });

  // Reset settings to defaults
  fastify.post('/reset', {
    preHandler: DEMO_MODE ? [] : [authenticate],
  }, async (request, reply) => {
    try {
      const userId = DEMO_MODE 
        ? 'demo-user-001' 
        : (request.user?.id || '');

      if (!userId) {
        return reply.status(401).send({
          success: false,
          error: 'User not authenticated'
        });
      }

      // Delete existing settings (will use defaults)
      await prisma.farmerSettings.deleteMany({
        where: { userId }
      });

      Logger.info('Settings reset to defaults', { userId });

      return {
        success: true,
        data: {
          userId,
          ...DEFAULT_SETTINGS,
          isDefault: true
        },
        message: 'Settings reset to defaults'
      };
    } catch (error: any) {
      Logger.error('Failed to reset settings', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to reset settings'
      });
    }
  });
}
