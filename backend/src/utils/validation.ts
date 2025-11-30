import { z } from 'zod';
import { SensorType, SensorStatus } from '../types/prisma';

export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

export const registerSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  farmName: z.string().min(2, 'Farm name must be at least 2 characters'),
  farmSize: z.number().positive('Farm size must be positive'),
  phone: z.string().optional(),
  location: z.string().optional()
});

export const createSensorSchema = z.object({
  name: z.string().min(2, 'Sensor name must be at least 2 characters'),
  type: z.nativeEnum(SensorType),
  location: z.string().optional(),
  hubId: z.string().optional()
});

export const updateSensorSchema = z.object({
  name: z.string().min(2, 'Sensor name must be at least 2 characters').optional(),
  location: z.string().optional(),
  status: z.nativeEnum(SensorStatus).optional()
});

export const sensorReadingSchema = z.object({
  temperature: z.number().optional(),
  humidity: z.number().optional(),
  soilMoisture: z.number().optional(),
  pH: z.number().optional(),
  batteryLevel: z.number().optional()
});


export const paginationSchema = z.object({
  page: z.string().transform(Number).pipe(z.number().int().positive()).default('1'),
  limit: z.string().transform(Number).pipe(z.number().int().positive().max(100)).default('10')
})

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(1, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters')
})
;