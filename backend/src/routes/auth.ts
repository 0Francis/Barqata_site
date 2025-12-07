import { FastifyInstance } from 'fastify';
import { AuthController } from '../controllers/AuthController';
import { authenticate } from '../middleware/auth';
import { authRateLimiter } from '../plugins/rateLimit';
import { validateBody } from '../middleware/validation';
import { loginSchema, registerSchema } from '../utils/validation';

const authController = new AuthController();

export async function authRoutes(fastify: FastifyInstance) {
  // Public routes with rate limiting and validation
  fastify.post('/login', {
    preHandler: [authRateLimiter, validateBody(loginSchema)],
    handler: authController.login.bind(authController)
  });
  
  fastify.post('/register', {
    preHandler: [authRateLimiter, validateBody(registerSchema)],
    handler: authController.register.bind(authController)
  });

  // Refresh token endpoint
  fastify.post('/refresh', {
    preHandler: authRateLimiter,
    handler: authController.refreshToken.bind(authController)
  });

  // Logout endpoint
  fastify.post('/logout', {
    preHandler: authenticate,
    handler: authController.logout.bind(authController)
  });

  // Logout from all devices
  fastify.post('/logout-all', {
    preHandler: authenticate,
    handler: authController.logoutAll.bind(authController)
  });

  // Protected routes
  fastify.get('/profile', {
    preHandler: authenticate,
    handler: authController.getProfile.bind(authController)
  });

  // Get active sessions
  fastify.get('/sessions', {
    preHandler: authenticate,
    handler: authController.getSessions.bind(authController)
  });
}