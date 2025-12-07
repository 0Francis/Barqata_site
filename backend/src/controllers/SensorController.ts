import { FastifyRequest, FastifyReply } from 'fastify';
import { SensorService } from '../services/SensorService';
import { CreateSensorRequest, UpdateSensorRequest, SensorReadingData } from '../types';
import { Logger } from '../utils/logger';
import { handleError } from '../utils/errorHandler';

export class SensorController {
  private sensorService: SensorService;

  constructor() {
    this.sensorService = new SensorService();
  }

  async getAllSensors(request: FastifyRequest, reply: FastifyReply) {
    try {
      // TEMPORARY: Handle demo mode where user may not be authenticated
      const farmerId = request.user?.role === 'FARMER' ? request.user.id : undefined;
      
      const result = await this.sensorService.getSensors(farmerId);
      
      reply.send(result);
    } catch (error: any) {
      handleError(reply, error, 'Get all sensors', 500);
    }
  }

  async getSensorById(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const { days = 7 } = request.query as any;
      
      const result = await this.sensorService.getSensorById(id, parseInt(days));
      
      reply.send(result);
    } catch (error: any) {
      handleError(reply, error, 'Get sensor by ID', 404);
    }
  }

  async createSensor(request: FastifyRequest, reply: FastifyReply) {
    try {
      const sensorData = request.body as CreateSensorRequest;
      const farmerId = request.user.id;
      
      const result = await this.sensorService.createSensor({
        ...sensorData,
        farmerId
      });
      
      Logger.info(`Sensor created: ${sensorData.name} for farmer ${farmerId}`);
      
      reply.status(201).send(result);
    } catch (error: any) {
      handleError(reply, error, 'Create sensor', 400);
    }
  }

  async updateSensor(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const updateData = request.body as UpdateSensorRequest;
      
      const result = await this.sensorService.updateSensor(id, updateData);
      
      Logger.info(`Sensor updated: ${id}`);
      
      reply.send(result);
    } catch (error: any) {
      handleError(reply, error, 'Update sensor', 400);
    }
  }

  async addSensorReading(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const readingData = request.body as SensorReadingData;
      
      const result = await this.sensorService.addSensorReading(id, readingData);
      
      Logger.info(`Reading added to sensor: ${id}`);
      
      reply.status(201).send(result);
    } catch (error: any) {
      handleError(reply, error, 'Add sensor reading', 400);
    }
  }

  async getSensorReadings(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const { days = 7 } = request.query as any;
      
      const result = await this.sensorService.getSensorReadings(id, parseInt(days));
      
      reply.send(result);
    } catch (error: any) {
      handleError(reply, error, 'Get sensor readings', 404);
    }
  }
}