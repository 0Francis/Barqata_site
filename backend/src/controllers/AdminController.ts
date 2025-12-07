import { FastifyRequest, FastifyReply } from 'fastify';
import { AdminService } from '../services/AdminService';
import { Logger } from '../utils/logger';
import { handleError } from '../utils/errorHandler';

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
      handleError(reply, error, 'Get analytics', 500);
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
      handleError(reply, error, 'Get system stats', 500);
    }
  }
}