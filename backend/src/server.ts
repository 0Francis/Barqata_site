import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file (for local development)
// In production (Render), env vars are provided directly - but loading .env won't hurt
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import { authRoutes } from './routes/auth';
import { farmerRoutes } from './routes/farmers';
import { sensorRoutes } from './routes/sensors';
import { adminRoutes } from './routes/admin';
import { contactRoutes } from './routes/contact';
import { taskRoutes } from './routes/tasks';
import { coldStorageRoutes } from './routes/coldStorage';
import { reportRoutes } from './routes/reports';
import { settingsRoutes } from './routes/settings';
import { solarRoutes } from './routes/solar';
import { coldStorageMonitoringRoutes } from './routes/coldStorageMonitoring';
import { Logger } from './utils/logger';
import prisma from './config/database';

const fastify = Fastify({
  logger: process.env.NODE_ENV === 'development'
});

// Register plugins
async function registerPlugins() {
  // CORS configuration - allow Vercel frontend
  await fastify.register(cors, {
    origin: [
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      'https://barqata-mvp.vercel.app',
      /\.vercel\.app$/  // Allow all Vercel preview deployments
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  });

  
  if (process.env.NODE_ENV !== 'development') {
    await fastify.register(helmet);
  }
}

// Register routes
async function registerRoutes() {
  await fastify.register(authRoutes, { prefix: '/api/auth' });
  await fastify.register(farmerRoutes, { prefix: '/api/farmers' });
  await fastify.register(sensorRoutes, { prefix: '/api/sensors' });
  await fastify.register(adminRoutes, { prefix: '/api/admin' });
  await fastify.register(contactRoutes, { prefix: '/api/contact' });
  await fastify.register(taskRoutes, { prefix: '/api/tasks' });
  await fastify.register(coldStorageRoutes, { prefix: '/api/cold-storage' });
  await fastify.register(reportRoutes, { prefix: '/api/reports' });
  await fastify.register(settingsRoutes, { prefix: '/api/settings' });
  await fastify.register(solarRoutes, { prefix: '/api/solar' });
  await fastify.register(coldStorageMonitoringRoutes, { prefix: '/api/cold-storage-monitoring' });

  // Health check with DB connection test
  fastify.get('/health', async () => {
    let dbStatus = 'unknown';
    try {
      await prisma.$queryRaw`SELECT 1`;
      dbStatus = 'connected';
    } catch (error) {
      dbStatus = 'disconnected';
      Logger.error('Database health check failed', error);
    }

    return { 
      status: 'OK', 
      timestamp: new Date().toISOString(),
      database: dbStatus,
      environment: process.env.NODE_ENV || 'development'
    };
  });

  // API root
  fastify.get('/api', async () => {
    return { 
      message: 'BARQATA API', 
      version: '1.0.0',
      documentation: '/api/docs'
    };
  });
}

// Error handler
fastify.setErrorHandler((error, request, reply) => {
  Logger.error('Unhandled error', error);

  if (error.validation) {
    return reply.status(400).send({
      success: false,
      error: 'Validation failed',
      details: error.validation
    });
  }

  reply.status(500).send({
    success: false,
    error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
  });
});

// Not found handler
fastify.setNotFoundHandler((request, reply) => {
  reply.status(404).send({
    success: false,
    error: 'Route not found'
  });
});

// Start server
async function startServer() {
  try {
    await registerPlugins();
    await registerRoutes();

    const port = parseInt(process.env.PORT || '3001');
    const host = process.env.NODE_ENV === 'development' ? 'localhost' : '0.0.0.0';

    await fastify.listen({ port, host });
    
    Logger.info(`BARQATA API server running on http://${host}:${port}`);
    Logger.info(`Environment: ${process.env.NODE_ENV}`);
    
    // Graceful shutdown
    process.on('SIGINT', async () => {
      Logger.info('Shutting down server...');
      await fastify.close();
      process.exit(0);
    });

  } catch (error) {
    Logger.error('Failed to start server', error);
    process.exit(1);
  }
}

startServer();