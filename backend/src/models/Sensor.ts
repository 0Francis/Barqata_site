import { SensorType, SensorStatus } from '../types/prisma';
import { SensorReading } from './SensorReading';

export class Sensor {
  constructor(
    public id: string,
    public name: string,
    public type: SensorType,
    public status: SensorStatus,
    public location: string | null,
    public farmerId: string,
    public hubId: string | null,
    public installedAt: Date,
    public createdAt: Date,
    public updatedAt: Date,
    public readings: SensorReading[] = []
  ) {}

  static fromPrisma(sensor: any): Sensor {
    return new Sensor(
      sensor.id,
      sensor.name,
      sensor.type as SensorType,
      sensor.status as SensorStatus,
      sensor.location,
      sensor.farmerId,
      sensor.hubId,
      sensor.installedAt,
      sensor.createdAt,
      sensor.updatedAt,
      sensor.readings ? sensor.readings.map(SensorReading.fromPrisma) : []
    );
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      type: this.type,
      status: this.status,
      location: this.location,
      farmerId: this.farmerId,
      hubId: this.hubId,
      installedAt: this.installedAt,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      readings: this.readings.map(reading => reading.toJSON())
    };
  }
}