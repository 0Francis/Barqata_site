import { FastifyRequest, FastifyReply } from 'fastify';
import { FarmerService } from '../services/FarmerService';
import { Logger } from '../utils/logger';

export class FarmerController {
  private farmerService: FarmerService;

  constructor() {
    this.farmerService = new FarmerService();
  }

  async getAllFarmers(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { page = 1, limit = 10 } = request.query as any;
      
      const result = await this.farmerService.getAllFarmers(
        parseInt(page),
        parseInt(limit)
      );
      
      reply.send(result);
    } catch (error: any) {
      Logger.error('Get all farmers failed', error);
      reply.status(500).send({
        success: false,
        error: error.message
      });
    }
  }

  async getFarmerById(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      
      const farmer = await this.farmerService.getFarmerById(id);
      
      reply.send({
        success: true,
        data: farmer
      });
    } catch (error: any) {
      Logger.error('Get farmer by ID failed', error);
      reply.status(404).send({
        success: false,
        error: error.message
      });
    }
  }

  async getMySensors(request: FastifyRequest, reply: FastifyReply) {
    try {
      // TEMPORARY: Handle demo mode where user may not be authenticated
      const farmerId = request.user?.id;
      
      const result = await this.farmerService.getFarmerSensors(farmerId);
      
      reply.send(result);
    } catch (error: any) {
      Logger.error('Get farmer sensors failed', error);
      reply.status(500).send({
        success: false,
        error: error.message
      });
    }
  }

  async getMyStats(request: FastifyRequest, reply: FastifyReply) {
    try {
      // TEMPORARY: Handle demo mode where user may not be authenticated
      const farmerId = request.user?.id;
      
      const stats = await this.farmerService.getFarmerStats(farmerId);
      
      reply.send({
        success: true,
        data: stats
      });
    } catch (error: any) {
      Logger.error('Get farmer stats failed', error);
      reply.status(500).send({
        success: false,
        error: error.message
      });
    }
  }
}