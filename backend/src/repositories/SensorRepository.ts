import prisma from '../config/database';
import { BaseRepository } from './BaseRepository';

export class SensorRepository extends BaseRepository<any> {
  protected model = prisma.sensor;

  async findByFarmerId(farmerId: string, includeReadings: boolean = false) {
    return this.model.findMany({
      where: { farmerId },
      include: {
        readings: includeReadings ? {
          orderBy: { timestamp: 'desc' },
          take: 100
        } : false
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  async findWithReadings(sensorId: string, days: number = 7) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    return this.model.findUnique({
      where: { id: sensorId },
      include: {
        readings: {
          where: {
            timestamp: {
              gte: startDate
            }
          },
          orderBy: { timestamp: 'asc' }
        }
      }
    });
  }

  async createReading(sensorId: string, data: {
    temperature?: number;
    humidity?: number;
    soilMoisture?: number;
    pH?: number;
    batteryLevel?: number;
  }) {
    return prisma.sensorReading.create({
      data: {
        sensorId,
        ...data,
        timestamp: new Date()
      }
    });
  }

  async getSensorStats(farmerId?: string) {
    const where = farmerId ? { farmerId } : {};
    
    const [total, active, offline] = await Promise.all([
      this.model.count({ where }),
      this.model.count({ where: { ...where, status: 'ACTIVE' } }),
      this.model.count({ where: { ...where, status: 'OFFLINE' } })
    ]);

    return { total, active, offline };
  }
}