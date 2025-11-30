import { FastifyRequest, FastifyReply } from 'fastify';
import { ZodSchema } from 'zod';

export function validateBody(schema: ZodSchema) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const validation = schema.safeParse(request.body);
    
    if (!validation.success) {
      return reply.status(400).send({
        success: false,
        error: 'Validation failed',
        details: validation.error.errors
      });
    }

    request.body = validation.data;
  };
}

export function validateQuery(schema: ZodSchema) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const validation = schema.safeParse(request.query);
    
    if (!validation.success) {
      return reply.status(400).send({
        success: false,
        error: 'Validation failed',
        details: validation.error.errors
      });
    }

    request.query = validation.data;
  };
}

export function validateParams(schema: ZodSchema) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const validation = schema.safeParse(request.params);
    
    if (!validation.success) {
      return reply.status(400).send({
        success: false,
        error: 'Validation failed',
        details: validation.error.errors
      });
    }

    request.params = validation.data;
  };
}