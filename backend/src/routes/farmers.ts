import { FastifyInstance } from 'fastify';
import { FarmerController } from '../controllers/FarmerController';
import { authenticate, requireRole } from '../middleware/auth';
import prisma from '../config/database';
import { Logger } from '../utils/logger';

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

  // Admin: Update farmer
  fastify.put('/:id', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
  }, async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const updateData = request.body as {
        name?: string;
        phone?: string;
        farmName?: string;
        farmSize?: number;
        location?: string;
      };

      // Find existing farmer
      const existingUser = await prisma.user.findUnique({
        where: { id },
        include: { profile: true }
      });

      if (!existingUser || existingUser.role !== 'FARMER') {
        return reply.status(404).send({
          success: false,
          error: 'Farmer not found'
        });
      }

      // Update profile
      const updatedProfile = await prisma.profile.update({
        where: { userId: id },
        data: {
          name: updateData.name,
          phone: updateData.phone,
          farmName: updateData.farmName,
          farmSize: updateData.farmSize,
          location: updateData.location
        }
      });

      // Create audit log
      const adminId = DEMO_MODE ? 'demo-admin' : request.user?.id;
      await prisma.auditLog.create({
        data: {
          userId: adminId || 'system',
          action: 'UPDATE_FARMER',
          resource: 'farmer',
          details: {
            farmerId: id,
            changes: updateData,
            previousValues: {
              name: existingUser.profile?.name,
              phone: existingUser.profile?.phone,
              farmName: existingUser.profile?.farmName,
              farmSize: existingUser.profile?.farmSize,
              location: existingUser.profile?.location
            }
          }
        }
      });

      Logger.info('Farmer updated', { farmerId: id, adminId });

      return {
        success: true,
        data: updatedProfile,
        message: 'Farmer updated successfully'
      };
    } catch (error: any) {
      Logger.error('Failed to update farmer', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to update farmer'
      });
    }
  });

  // Admin: Soft delete farmer
  fastify.delete('/:id', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
  }, async (request, reply) => {
    try {
      const { id } = request.params as { id: string };
      const { permanent = false } = request.query as { permanent?: boolean };

      // Find existing farmer
      const existingUser = await prisma.user.findUnique({
        where: { id },
        include: { profile: true }
      });

      if (!existingUser || existingUser.role !== 'FARMER') {
        return reply.status(404).send({
          success: false,
          error: 'Farmer not found'
        });
      }

      const adminId = DEMO_MODE ? 'demo-admin' : request.user?.id;

      if (permanent) {
        // Hard delete - cascades to related records
        await prisma.user.delete({
          where: { id }
        });

        await prisma.auditLog.create({
          data: {
            userId: adminId || 'system',
            action: 'DELETE_FARMER_PERMANENT',
            resource: 'farmer',
            details: {
              farmerId: id,
              farmerEmail: existingUser.email,
              farmerName: existingUser.profile?.name
            }
          }
        });

        Logger.info('Farmer permanently deleted', { farmerId: id, adminId });

        return {
          success: true,
          message: 'Farmer permanently deleted'
        };
      } else {
        // Soft delete
        await prisma.user.update({
          where: { id },
          data: {
            isActive: false,
            deletedAt: new Date()
          }
        });

        await prisma.auditLog.create({
          data: {
            userId: adminId || 'system',
            action: 'DELETE_FARMER_SOFT',
            resource: 'farmer',
            details: {
              farmerId: id,
              farmerEmail: existingUser.email,
              farmerName: existingUser.profile?.name
            }
          }
        });

        Logger.info('Farmer soft deleted', { farmerId: id, adminId });

        return {
          success: true,
          message: 'Farmer deactivated successfully'
        };
      }
    } catch (error: any) {
      Logger.error('Failed to delete farmer', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to delete farmer'
      });
    }
  });

  // Admin: Restore soft-deleted farmer
  fastify.post('/:id/restore', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
  }, async (request, reply) => {
    try {
      const { id } = request.params as { id: string };

      const existingUser = await prisma.user.findUnique({
        where: { id }
      });

      if (!existingUser || existingUser.role !== 'FARMER') {
        return reply.status(404).send({
          success: false,
          error: 'Farmer not found'
        });
      }

      if (existingUser.isActive) {
        return reply.status(400).send({
          success: false,
          error: 'Farmer is already active'
        });
      }

      await prisma.user.update({
        where: { id },
        data: {
          isActive: true,
          deletedAt: null
        }
      });

      const adminId = DEMO_MODE ? 'demo-admin' : request.user?.id;
      await prisma.auditLog.create({
        data: {
          userId: adminId || 'system',
          action: 'RESTORE_FARMER',
          resource: 'farmer',
          details: { farmerId: id }
        }
      });

      Logger.info('Farmer restored', { farmerId: id, adminId });

      return {
        success: true,
        message: 'Farmer restored successfully'
      };
    } catch (error: any) {
      Logger.error('Failed to restore farmer', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to restore farmer'
      });
    }
  });
}