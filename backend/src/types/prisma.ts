// Re-export Prisma client and types
export { PrismaClient } from '@prisma/client';

// Define enums locally to avoid import issues before generation
export enum UserRole {
  ADMIN = 'ADMIN',
  FARMER = 'FARMER'
}

export enum SensorType {
  SOIL_MOISTURE = 'SOIL_MOISTURE',
  TEMPERATURE = 'TEMPERATURE',
  HUMIDITY = 'HUMIDITY',
  PH = 'PH',
  MULTI_PARAMETER = 'MULTI_PARAMETER'
}

export enum SensorStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  MAINTENANCE = 'MAINTENANCE',
  OFFLINE = 'OFFLINE'
}

export enum HubStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  OFFLINE = 'OFFLINE'
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED'
}

export enum StorageTier {
  PILOT = 'PILOT',
  GROWTH = 'GROWTH',
  ANCHOR = 'ANCHOR'
}

export enum StorageStatus {
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}