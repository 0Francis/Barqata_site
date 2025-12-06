import { FastifyRequest, FastifyReply } from 'fastify';
import { ColdStorageService } from '../services/ColdStorageService';
import { CreateColdStorageRequest, UpdateColdStorageRequest } from '../types';
import { Logger } from '../utils/logger';

export class ColdStorageController {
  private coldStorageService: ColdStorageService;

  constructor() {
    this.coldStorageService = new ColdStorageService();
  }

  // Get pricing tiers
  async getPricingTiers(request: FastifyRequest, reply: FastifyReply) {
    try {
      const tiers = this.coldStorageService.getPricingTiers();
      reply.send({ success: true, data: tiers });
    } catch (error: any) {
      Logger.error('Get pricing tiers failed', error);
      reply.status(500).send({ success: false, error: error.message });
    }
  }

  // Get product types
  async getProductTypes(request: FastifyRequest, reply: FastifyReply) {
    try {
      const types = this.coldStorageService.getProductTypes();
      reply.send({ success: true, data: types });
    } catch (error: any) {
      Logger.error('Get product types failed', error);
      reply.status(500).send({ success: false, error: error.message });
    }
  }

  // Calculate storage cost estimate
  async calculateCost(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { quantity, tier, days } = request.query as { quantity: string; tier: string; days: string };
      const cost = this.coldStorageService.calculateStorageCost(
        parseFloat(quantity),
        tier as any,
        parseInt(days) || 7
      );
      const rate = this.coldStorageService.getColdStorageRate(tier as any);
      
      reply.send({
        success: true,
        data: {
          quantity: parseFloat(quantity),
          tier,
          days: parseInt(days) || 7,
          ratePerKgPerDay: rate,
          estimatedCost: cost,
          currency: 'KES'
        }
      });
    } catch (error: any) {
      Logger.error('Calculate cost failed', error);
      reply.status(400).send({ success: false, error: error.message });
    }
  }

  // Create storage booking
  async createBooking(request: FastifyRequest, reply: FastifyReply) {
    try {
      const user = (request as any).user;
      const data = request.body as CreateColdStorageRequest;
      
      const result = await this.coldStorageService.createStorageBooking(user.id, data);
      
      Logger.info(`Cold storage booking created for farmer: ${user.id}`);
      reply.status(201).send(result);
    } catch (error: any) {
      Logger.error('Create booking failed', error);
      reply.status(400).send({ success: false, error: error.message });
    }
  }

  // Get storage by ID
  async getStorageById(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const result = await this.coldStorageService.getStorageById(id);
      reply.send(result);
    } catch (error: any) {
      Logger.error('Get storage failed', error);
      reply.status(404).send({ success: false, error: error.message });
    }
  }

  // Get active storage for current farmer
  async getActiveStorage(request: FastifyRequest, reply: FastifyReply) {
    try {
      const user = (request as any).user;
      const result = await this.coldStorageService.getActiveStorage(user.id);
      reply.send(result);
    } catch (error: any) {
      Logger.error('Get active storage failed', error);
      reply.status(500).send({ success: false, error: error.message });
    }
  }

  // Get all storage for current farmer
  async getAllStorage(request: FastifyRequest, reply: FastifyReply) {
    try {
      const user = (request as any).user;
      const result = await this.coldStorageService.getAllStorageByFarmer(user.id);
      reply.send(result);
    } catch (error: any) {
      Logger.error('Get all storage failed', error);
      reply.status(500).send({ success: false, error: error.message });
    }
  }

  // Update storage
  async updateStorage(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const data = request.body as UpdateColdStorageRequest;
      
      const result = await this.coldStorageService.updateStorage(id, data);
      
      Logger.info(`Cold storage updated: ${id}`);
      reply.send(result);
    } catch (error: any) {
      Logger.error('Update storage failed', error);
      reply.status(400).send({ success: false, error: error.message });
    }
  }

  // Complete storage
  async completeStorage(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const result = await this.coldStorageService.completeStorage(id);
      
      Logger.info(`Cold storage completed: ${id}`);
      reply.send(result);
    } catch (error: any) {
      Logger.error('Complete storage failed', error);
      reply.status(400).send({ success: false, error: error.message });
    }
  }

  // Cancel storage
  async cancelStorage(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const result = await this.coldStorageService.cancelStorage(id);
      
      Logger.info(`Cold storage cancelled: ${id}`);
      reply.send(result);
    } catch (error: any) {
      Logger.error('Cancel storage failed', error);
      reply.status(400).send({ success: false, error: error.message });
    }
  }

  // Simulate temperature update (for demo)
  async simulateTemperature(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as { id: string };
      const result = await this.coldStorageService.simulateTemperatureUpdate(id);
      
      if (!result) {
        reply.status(404).send({ success: false, error: 'Storage not found' });
        return;
      }
      
      reply.send(result);
    } catch (error: any) {
      Logger.error('Simulate temperature failed', error);
      reply.status(500).send({ success: false, error: error.message });
    }
  }
}
