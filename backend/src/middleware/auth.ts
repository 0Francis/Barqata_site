import { FastifyRequest, FastifyReply } from 'fastify';
import { AuthService } from '../services/AuthService';

const authService = new AuthService();

export interface AuthUser {
  id: string;
  email: string;
  role: string;
}

declare module 'fastify' {
  interface FastifyRequest {
    user: AuthUser;
  }
}

export async function authenticate(request: FastifyRequest, reply: FastifyReply) {
  const authHeader = request.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return reply.status(401).send({
      success: false,
      error: 'Authentication required'
    });
  }

  const token = authHeader.substring(7);

  try {
    const user = await authService.validateToken(token);
    request.user = user;
  } catch (error) {
    return reply.status(401).send({
      success: false,
      error: 'Invalid token'
    });
  }
}

export function requireRole(roles: string | string[]) {
  const allowedRoles = Array.isArray(roles) ? roles : [roles];
  
  return async (request: FastifyRequest, reply: FastifyReply) => {
    if (!allowedRoles.includes(request.user.role)) {
      return reply.status(403).send({
        success: false,
        error: 'Insufficient permissions'
      });
    }
  };
}