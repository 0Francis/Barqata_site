import { FastifyRequest, FastifyReply } from 'fastify';
import { ReportService } from '../services/ReportService';
import { Logger } from '../utils/logger';
import { handleError } from '../utils/errorHandler';

export class ReportController {
  private reportService: ReportService;

  constructor() {
    this.reportService = new ReportService();
  }

  // Generate sensor report
  async getSensorReport(request: FastifyRequest, reply: FastifyReply) {
    try {
      const user = (request as any).user;
      const { days = 30 } = request.query as { days?: string };
      
      const result = await this.reportService.generateSensorReport(user.id, parseInt(days as string));
      
      Logger.info(`Sensor report generated for farmer: ${user.id}`);
      reply.send(result);
    } catch (error: any) {
      handleError(reply, error, 'Generate sensor report', 500);
    }
  }

  // Export sensor data as CSV
  async exportCSV(request: FastifyRequest, reply: FastifyReply) {
    try {
      const user = (request as any).user;
      const { days = 30 } = request.query as { days?: string };
      
      const csv = await this.reportService.exportReportCSV(user.id, parseInt(days as string));
      
      Logger.info(`CSV export generated for farmer: ${user.id}`);
      
      reply
        .header('Content-Type', 'text/csv')
        .header('Content-Disposition', `attachment; filename="sensor-report-${new Date().toISOString().split('T')[0]}.csv"`)
        .send(csv);
    } catch (error: any) {
      handleError(reply, error, 'Export CSV', 500);
    }
  }

  // Get sensor statistics
  async getSensorStats(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { sensorId } = request.params as { sensorId: string };
      const { days = 7 } = request.query as { days?: string };
      
      const result = await this.reportService.getSensorStats(sensorId, parseInt(days as string));
      
      reply.send(result);
    } catch (error: any) {
      handleError(reply, error, 'Get sensor stats', 500);
    }
  }

  // Get cold storage report
  async getColdStorageReport(request: FastifyRequest, reply: FastifyReply) {
    try {
      const user = (request as any).user;
      
      const result = await this.reportService.getColdStorageReport(user.id);
      
      Logger.info(`Cold storage report generated for farmer: ${user.id}`);
      reply.send(result);
    } catch (error: any) {
      handleError(reply, error, 'Get cold storage report', 500);
    }
  }

  // Get sample user profile for demo
  async getSampleUserProfile(request: FastifyRequest, reply: FastifyReply) {
    try {
      const result = await this.reportService.getSampleUserProfile();
      
      Logger.info('Sample user profile retrieved');
      reply.send(result);
    } catch (error: any) {
      handleError(reply, error, 'Get sample user profile', 500);
    }
  }
}
