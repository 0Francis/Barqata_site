import { SensorRepository } from '../repositories/SensorRepository';
import { Sensor } from '../models/Sensor';
import { SensorReading } from '../models/SensorReading';
import { CreateSensorRequest, UpdateSensorRequest, SensorReadingData } from '../types';

export class SensorService {
  private sensorRepository: SensorRepository;

  constructor() {
    this.sensorRepository = new SensorRepository();
  }

  async getSensors(farmerId?: string) {
    const sensors = farmerId 
      ? await this.sensorRepository.findByFarmerId(farmerId, true)
      : await this.sensorRepository.findAll({
          include: { readings: { orderBy: { timestamp: 'desc' }, take: 1 } }
        });

    return {
      success: true,
      data: sensors.map((sensor: any) => Sensor.fromPrisma(sensor))
    };
  }

  async getSensorById(id: string, days: number = 7) {
    const sensor = await this.sensorRepository.findWithReadings(id, days);
    if (!sensor) {
      throw new Error('Sensor not found');
    }

    return {
      success: true,
      data: Sensor.fromPrisma(sensor)
    };
  }

  async createSensor(data: CreateSensorRequest & { farmerId: string }) {
    const sensor = await this.sensorRepository.create(data);
    
    return {
      success: true,
      data: Sensor.fromPrisma(sensor),
      message: 'Sensor created successfully'
    };
  }

  async updateSensor(id: string, data: UpdateSensorRequest) {
    const sensor = await this.sensorRepository.update(id, data);
    
    return {
      success: true,
      data: Sensor.fromPrisma(sensor),
      message: 'Sensor updated successfully'
    };
  }

  async addSensorReading(sensorId: string, data: SensorReadingData) {
    const reading = await this.sensorRepository.createReading(sensorId, data);
    
    return {
      success: true,
      data: SensorReading.fromPrisma(reading),
      message: 'Reading added successfully'
    };
  }

  async getSensorReadings(sensorId: string, days: number = 7) {
    const sensor = await this.sensorRepository.findWithReadings(sensorId, days);
    if (!sensor) {
      throw new Error('Sensor not found');
    }

    return {
      success: true,
      data: sensor.readings.map((reading: any) => SensorReading.fromPrisma(reading))
    };
  }
}