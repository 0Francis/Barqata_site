import { FastifyRequest, FastifyReply } from 'fastify';
import { AuthService } from '../services/AuthService';
import { LoginRequest, RegisterRequest } from '../types';
import { Logger } from '../utils/logger';

interface RefreshTokenRequest {
  refreshToken: string;
}

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  async login(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { email, password } = request.body as LoginRequest;
      const deviceInfo = request.headers['user-agent'] || undefined;
      
      const result = await this.authService.login({ email, password }, deviceInfo);
      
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
      const deviceInfo = request.headers['user-agent'] || undefined;
      
      const result = await this.authService.register(registerData, deviceInfo);
      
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

  async refreshToken(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { refreshToken } = request.body as RefreshTokenRequest;
      const deviceInfo = request.headers['user-agent'] || undefined;
      
      if (!refreshToken) {
        return reply.status(400).send({
          success: false,
          error: 'Refresh token is required'
        });
      }
      
      const result = await this.authService.refreshAccessToken(refreshToken, deviceInfo);
      
      reply.send({
        success: true,
        data: result
      });
    } catch (error: any) {
      Logger.error('Token refresh failed', error);
      reply.status(401).send({
        success: false,
        error: error.message
      });
    }
  }

  async logout(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { refreshToken } = request.body as RefreshTokenRequest;
      
      if (refreshToken) {
        await this.authService.logout(refreshToken);
      }
      
      reply.send({
        success: true,
        message: 'Logged out successfully'
      });
    } catch (error: any) {
      Logger.error('Logout failed', error);
      reply.status(500).send({
        success: false,
        error: 'Logout failed'
      });
    }
  }

  async logoutAll(request: FastifyRequest, reply: FastifyReply) {
    try {
      const userId = request.user.id;
      const count = await this.authService.logoutAll(userId);
      
      reply.send({
        success: true,
        message: `Logged out from ${count} sessions`
      });
    } catch (error: any) {
      Logger.error('Logout all failed', error);
      reply.status(500).send({
        success: false,
        error: 'Logout failed'
      });
    }
  }

  async getProfile(request: FastifyRequest, reply: FastifyReply) {
    try {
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

  async getSessions(request: FastifyRequest, reply: FastifyReply) {
    try {
      const userId = request.user.id;
      const sessions = await this.authService.getUserSessions(userId);
      
      reply.send({
        success: true,
        data: { sessions }
      });
    } catch (error: any) {
      Logger.error('Get sessions failed', error);
      reply.status(500).send({
        success: false,
        error: 'Failed to get sessions'
      });
    }
  }
}