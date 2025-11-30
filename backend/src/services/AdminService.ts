import { UserRepository } from '../repositories/UserRepository';
import { SensorRepository } from '../repositories/SensorRepository';
import prisma from '../config/database';
import { AnalyticsData } from '../types';

export class AdminService {
  private userRepository: UserRepository;
  private sensorRepository: SensorRepository;

  constructor() {
    this.userRepository = new UserRepository();
    this.sensorRepository = new SensorRepository();
  }

  async getAnalytics(): Promise<AnalyticsData> {
    const [
      totalFarmers,
      totalSensors,
      activeSensors,
      totalRevenue,
      pendingPayments,
      sensorReadingsToday
    ] = await Promise.all([
      this.userRepository.count({ role: 'FARMER' }),
      this.sensorRepository.count(),
      this.sensorRepository.count({ status: 'ACTIVE' }),
      this.getTotalRevenue(),
      this.getPendingPaymentsCount(),
      this.getTodayReadingsCount()
    ]);

    return {
      totalFarmers,
      totalSensors,
      activeSensors,
      totalRevenue,
      pendingPayments,
      sensorReadingsToday
    };
  }

  private async getTotalRevenue(): Promise<number> {
    const result = await prisma.payment.aggregate({
      where: { status: 'PAID' },
      _sum: { amount: true }
    });

    return result._sum.amount || 0;
  }

  private async getPendingPaymentsCount(): Promise<number> {
    return prisma.payment.count({
      where: { status: 'PENDING' }
    });
  }

  private async getTodayReadingsCount(): Promise<number> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return prisma.sensorReading.count({
      where: {
        timestamp: {
          gte: today
        }
      }
    });
  }

  async getSystemStats() {
    const analytics = await this.getAnalytics();
    
    // Get recent farmers (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentFarmers = await this.userRepository.count({
      role: 'FARMER',
      createdAt: {
        gte: sevenDaysAgo
      }
    });

    // Get sensor status distribution
    const sensorStatus = await prisma.sensor.groupBy({
      by: ['status'],
      _count: {
        id: true
      }
    });

    return {
      ...analytics,
      recentFarmers,
      sensorStatus
    };
  }
}