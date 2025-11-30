import { FastifyRequest, FastifyReply } from 'fastify';
import { AdminService } from '../services/AdminService';
import { Logger } from '../utils/logger';

export class AdminController {
  private adminService: AdminService;

  constructor() {
    this.adminService = new AdminService();
  }

  async getAnalytics(request: FastifyRequest, reply: FastifyReply) {
    try {
      const analytics = await this.adminService.getAnalytics();
      
      reply.send({
        success: true,
        data: analytics
      });
    } catch (error: any) {
      Logger.error('Get analytics failed', error);
      reply.status(500).send({
        success: false,
        error: error.message
      });
    }
  }

  async getSystemStats(request: FastifyRequest, reply: FastifyReply) {
    try {
      const stats = await this.adminService.getSystemStats();
      
      reply.send({
        success: true,
        data: stats
      });
    } catch (error: any) {
      Logger.error('Get system stats failed', error);
      reply.status(500).send({
        success: false,
        error: error.message
      });
    }
  }
}