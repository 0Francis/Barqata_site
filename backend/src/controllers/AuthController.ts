import { FastifyRequest, FastifyReply } from 'fastify';
import { AuthService } from '../services/AuthService';
import { LoginRequest, RegisterRequest } from '../types';
import { Logger } from '../utils/logger';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  async login(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { email, password } = request.body as LoginRequest;
      
      const result = await this.authService.login({ email, password });
      
      Logger.info(`User logged in: ${email}`);
      
      reply.send({
        success: true,
        data: result
      });
    } catch (error: any) {
      Logger.error('Login failed', error);
      reply.status(401).send({
        success: false,
        error: error.message
      });
    }
  }

  async register(request: FastifyRequest, reply: FastifyReply) {
    try {
      const registerData = request.body as RegisterRequest;
      
      const result = await this.authService.register(registerData);
      
      Logger.info(`New user registered: ${registerData.email}`);
      
      reply.status(201).send({
        success: true,
        data: result
      });
    } catch (error: any) {
      Logger.error('Registration failed', error);
      reply.status(400).send({
        success: false,
        error: error.message
      });
    }
  }

  async getProfile(request: FastifyRequest, reply: FastifyReply) {
    try {
      // User is attached to request by auth middleware
      const user = request.user;
      
      reply.send({
        success: true,
        data: { user }
      });
    } catch (error: any) {
      Logger.error('Get profile failed', error);
      reply.status(500).send({
        success: false,
        error: 'Failed to get profile'
      });
    }
  }
}