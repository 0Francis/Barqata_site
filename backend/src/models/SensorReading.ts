export class SensorReading {
  constructor(
    public id: string,
    public sensorId: string,
    public temperature: number | null,
    public humidity: number | null,
    public soilMoisture: number | null,
    public pH: number | null,
    public batteryLevel: number | null,
    public timestamp: Date
  ) {}

  static fromPrisma(reading: {
    id: string;
    sensorId: string;
    temperature: number | null;
    humidity: number | null;
    soilMoisture: number | null;
    pH: number | null;
    batteryLevel: number | null;
    timestamp: Date;
  }): SensorReading {
    return new SensorReading(
      reading.id,
      reading.sensorId,
      reading.temperature,
      reading.humidity,
      reading.soilMoisture,
      reading.pH,
      reading.batteryLevel,
      reading.timestamp
    );
  }

  toJSON() {
    return {
      id: this.id,
      sensorId: this.sensorId,
      temperature: this.temperature,
      humidity: this.humidity,
      soilMoisture: this.soilMoisture,
      pH: this.pH,
      batteryLevel: this.batteryLevel,
      timestamp: this.timestamp
    };
  }
}