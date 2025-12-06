import { FastifyRequest, FastifyReply } from 'fastify';
import { SensorService } from '../services/SensorService';
import { CreateSensorRequest, UpdateSensorRequest, SensorReadingData } from '../types';
import { Logger } from '../utils/logger';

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
      Logger.error('Get all sensors failed', error);
      reply.status(500).send({
        success: false,
        error: error.message
      });
    }
  }

  async getSensorById(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const { days = 7 } = request.query as any;
      
      const result = await this.sensorService.getSensorById(id, parseInt(days));
      
      reply.send(result);
    } catch (error: any) {
      Logger.error('Get sensor by ID failed', error);
      reply.status(404).send({
        success: false,
        error: error.message
      });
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
      Logger.error('Create sensor failed', error);
      reply.status(400).send({
        success: false,
        error: error.message
      });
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
      Logger.error('Update sensor failed', error);
      reply.status(400).send({
        success: false,
        error: error.message
      });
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
      Logger.error('Add sensor reading failed', error);
      reply.status(400).send({
        success: false,
        error: error.message
      });
    }
  }

  async getSensorReadings(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const { days = 7 } = request.query as any;
      
      const result = await this.sensorService.getSensorReadings(id, parseInt(days));
      
      reply.send(result);
    } catch (error: any) {
      Logger.error('Get sensor readings failed', error);
      reply.status(404).send({
        success: false,
        error: error.message
      });
    }
  }
}