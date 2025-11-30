import { FastifyInstance } from 'fastify';
import { AuthController } from '../controllers/AuthController';
import { authenticate } from '../middleware/auth';

const authController = new AuthController();

export async function authRoutes(fastify: FastifyInstance) {
  // Public routes
  fastify.post('/login', authController.login.bind(authController));
  fastify.post('/register', authController.register.bind(authController));

  // Protected routes
  fastify.get('/profile', {
    preHandler: authenticate,
    handler: authController.getProfile.bind(authController)
  });
}