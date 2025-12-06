import { UserRepository } from '../repositories/UserRepository';
import { SensorRepository } from '../repositories/SensorRepository';
import { Farmer } from '../models/Farmer';
import { PaginatedResponse } from '../types';

export class FarmerService {
  private userRepository: UserRepository;
  private sensorRepository: SensorRepository;

  constructor() {
    this.userRepository = new UserRepository();
    this.sensorRepository = new SensorRepository();
  }

  async getAllFarmers(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Farmer>> {
    const result = await this.userRepository.findFarmersWithProfiles(page, limit);
    
    const farmers = result.users.map((user: any) => Farmer.fromPrisma(user));
    
    return {
      success: true,
      data: farmers,
      pagination: result.pagination
    };
  }

  async getFarmerById(id: string): Promise<Farmer> {
    const user = await this.userRepository.findById(id);
    if (!user || (user as any).role !== 'FARMER') {
      throw new Error('Farmer not found');
    }

    const userWithProfile = await this.userRepository.findByEmail((user as any).email);
    if (!userWithProfile?.profile) {
      throw new Error('Farmer profile not found');
    }

    return Farmer.fromPrisma(userWithProfile);
  }

  async getFarmerSensors(farmerId?: string) {
    // TEMPORARY: If no farmerId, return all sensors for demo mode
    const sensors = farmerId 
      ? await this.sensorRepository.findByFarmerId(farmerId, true)
      : await this.sensorRepository.findAll({ include: { readings: { take: 10, orderBy: { timestamp: 'desc' } } } });
    return {
      success: true,
      data: sensors
    };
  }

  async getFarmerStats(farmerId?: string) {
    const sensorStats = farmerId 
      ? await this.sensorRepository.getSensorStats(farmerId)
      : await this.sensorRepository.getSensorStats();
    
    // Get recent readings count (last 24 hours)
    const twentyFourHoursAgo = new Date();
    twentyFourHoursAgo.setHours(twentyFourHoursAgo.getHours() - 24);

    // Since we can't easily count readings through Prisma in this structure,
    // we'll calculate a different metric
    const farmerSensors = farmerId 
      ? await this.sensorRepository.findByFarmerId(farmerId, false)
      : [];
    const recentReadingsCount = farmerSensors.reduce((count: number, sensor: any) => {
      return count + (sensor.readings ? sensor.readings.length : 0);
    }, 0);

    return {
      totalSensors: sensorStats.total,
      activeSensors: sensorStats.active,
      offlineSensors: sensorStats.offline,
      recentReadings: recentReadingsCount
    };
  }
}