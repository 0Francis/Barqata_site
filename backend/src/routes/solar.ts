import { FastifyInstance } from 'fastify';
import { authenticate, requireRole } from '../middleware/auth';
import prisma from '../config/database';
import { Logger } from '../utils/logger';

const DEMO_MODE = true;

// Generate simulated solar data for demo
function generateDemoSolarData(days: number = 30) {
  const data = [];
  const now = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    date.setHours(12, 0, 0, 0);
    
    // Simulate daily solar generation (varies by "weather")
    const baseGeneration = 150 + Math.random() * 100; // 150-250 kWh base
    const weatherFactor = 0.6 + Math.random() * 0.4; // 60-100% efficiency
    const totalGenerated = Number((baseGeneration * weatherFactor).toFixed(2));
    
    // Distribution breakdown
    const irrigationUsage = Number((totalGenerated * (0.25 + Math.random() * 0.1)).toFixed(2));
    const coldStorageUsage = Number((totalGenerated * (0.35 + Math.random() * 0.1)).toFixed(2));
    const farmerDistribution = Number((totalGenerated * (0.2 + Math.random() * 0.1)).toFixed(2));
    
    const totalUsed = irrigationUsage + coldStorageUsage + farmerDistribution;
    const utilizationPercent = Number(((totalUsed / totalGenerated) * 100).toFixed(2));
    
    data.push({
      id: `solar-${i}`,
      timestamp: date.toISOString(),
      totalGenerated,
      irrigationUsage,
      coldStorageUsage,
      farmerDistribution,
      utilizationPercent,
      createdAt: date.toISOString()
    });
  }
  
  return data;
}

export async function solarRoutes(fastify: FastifyInstance) {
  // Get solar energy overview (Admin only)
  fastify.get('/overview', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
  }, async (request, reply) => {
    try {
      if (DEMO_MODE) {
        const demoData = generateDemoSolarData(30);
        const latest = demoData[demoData.length - 1];
        const weekData = demoData.slice(-7);
        
        // Calculate weekly totals
        const weeklyTotals = weekData.reduce((acc, day) => ({
          totalGenerated: acc.totalGenerated + day.totalGenerated,
          irrigationUsage: acc.irrigationUsage + day.irrigationUsage,
          coldStorageUsage: acc.coldStorageUsage + day.coldStorageUsage,
          farmerDistribution: acc.farmerDistribution + day.farmerDistribution,
        }), { totalGenerated: 0, irrigationUsage: 0, coldStorageUsage: 0, farmerDistribution: 0 });
        
        const avgUtilization = weekData.reduce((sum, d) => sum + d.utilizationPercent, 0) / weekData.length;
        
        return {
          success: true,
          data: {
            today: latest,
            weekly: {
              totalGenerated: Number(weeklyTotals.totalGenerated.toFixed(2)),
              irrigationUsage: Number(weeklyTotals.irrigationUsage.toFixed(2)),
              coldStorageUsage: Number(weeklyTotals.coldStorageUsage.toFixed(2)),
              farmerDistribution: Number(weeklyTotals.farmerDistribution.toFixed(2)),
              avgUtilization: Number(avgUtilization.toFixed(2))
            },
            kpis: {
              peakGeneration: Math.max(...demoData.map(d => d.totalGenerated)),
              avgDailyGeneration: Number((demoData.reduce((sum, d) => sum + d.totalGenerated, 0) / demoData.length).toFixed(2)),
              totalMonthlyGeneration: Number(demoData.reduce((sum, d) => sum + d.totalGenerated, 0).toFixed(2)),
              currentEfficiency: latest.utilizationPercent
            }
          }
        };
      }
      
      // Production: fetch from database
      const logs = await prisma.solarEnergyLog.findMany({
        orderBy: { timestamp: 'desc' },
        take: 30
      });
      
      return {
        success: true,
        data: logs
      };
    } catch (error: any) {
      Logger.error('Failed to fetch solar overview', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to fetch solar energy data'
      });
    }
  });

  // Get solar energy history (Admin only)
  fastify.get('/history', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
  }, async (request, reply) => {
    try {
      const { days = '30' } = request.query as { days?: string };
      const numDays = Math.min(parseInt(days) || 30, 90);
      
      if (DEMO_MODE) {
        const demoData = generateDemoSolarData(numDays);
        return {
          success: true,
          data: demoData
        };
      }
      
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - numDays);
      
      const logs = await prisma.solarEnergyLog.findMany({
        where: {
          timestamp: { gte: startDate }
        },
        orderBy: { timestamp: 'asc' }
      });
      
      return {
        success: true,
        data: logs
      };
    } catch (error: any) {
      Logger.error('Failed to fetch solar history', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to fetch solar energy history'
      });
    }
  });

  // Log solar energy data (for IoT integration)
  fastify.post('/log', {
    preHandler: DEMO_MODE ? [] : [authenticate, requireRole('ADMIN')],
  }, async (request, reply) => {
    try {
      const { totalGenerated, irrigationUsage, coldStorageUsage, farmerDistribution } = request.body as {
        totalGenerated: number;
        irrigationUsage?: number;
        coldStorageUsage?: number;
        farmerDistribution?: number;
      };

      if (!totalGenerated || totalGenerated < 0) {
        return reply.status(400).send({
          success: false,
          error: 'Invalid totalGenerated value'
        });
      }

      const totalUsed = (irrigationUsage || 0) + (coldStorageUsage || 0) + (farmerDistribution || 0);
      const utilizationPercent = totalGenerated > 0 ? (totalUsed / totalGenerated) * 100 : 0;

      const log = await prisma.solarEnergyLog.create({
        data: {
          totalGenerated: Number(totalGenerated.toFixed(2)),
          irrigationUsage: Number((irrigationUsage || 0).toFixed(2)),
          coldStorageUsage: Number((coldStorageUsage || 0).toFixed(2)),
          farmerDistribution: Number((farmerDistribution || 0).toFixed(2)),
          utilizationPercent: Number(utilizationPercent.toFixed(2))
        }
      });

      Logger.info('Solar energy logged', { id: log.id, totalGenerated });

      return {
        success: true,
        data: log
      };
    } catch (error: any) {
      Logger.error('Failed to log solar energy', error);
      return reply.status(500).send({
        success: false,
        error: 'Failed to log solar energy data'
      });
    }
  });
}
