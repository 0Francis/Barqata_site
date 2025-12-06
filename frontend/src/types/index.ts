export interface User {
  id: string;
  email: string;
  role: 'ADMIN' | 'FARMER';
  name: string;
  farmName: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  farmName: string;
  farmSize: number;
  phone?: string;
  location?: string;
}

export interface Sensor {
  id: string;
  name: string;
  type: 'SOIL_MOISTURE' | 'TEMPERATURE' | 'HUMIDITY' | 'PH' | 'MULTI_PARAMETER';
  status: 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE' | 'OFFLINE';
  location: string | null;
  farmerId: string;
  hubId: string | null;
  installedAt: string;
  createdAt: string;
  updatedAt: string;
  readings: SensorReading[];
}

export interface SensorReading {
  id: string;
  sensorId: string;
  temperature: number | null;
  humidity: number | null;
  soilMoisture: number | null;
  pH: number | null;
  batteryLevel: number | null;
  timestamp: string;
}

export interface Farmer {
  id: string;
  email: string;
  role: 'FARMER';
  name: string;
  phone: string | null;
  farmName: string;
  farmSize: number;
  location: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AnalyticsData {
  totalFarmers: number;
  totalSensors: number;
  activeSensors: number;
  totalRevenue: number;
  pendingPayments: number;
  sensorReadingsToday: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Cold Storage Types
export type StorageTier = 'PILOT' | 'GROWTH' | 'ANCHOR';
export type StorageStatus = 'ACTIVE' | 'COMPLETED' | 'CANCELLED';

export interface ColdStorage {
  id: string;
  farmerId: string;
  productType: string;
  quantity: number;
  tier: StorageTier;
  startDate: string;
  endDate: string | null;
  status: StorageStatus;
  temperature: number | null;
  currentTemp: number | null;
  totalCharge: number;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ColdStoragePricing {
  ratePerKgPerDay: number;
  quantity: number;
  estimatedDays: number;
  estimatedCost: number;
  currency: string;
}

export interface PricingTier {
  tier: StorageTier;
  name: string;
  ratePerKgPerDay: number;
  description: string;
  features: string[];
}

export interface ProductType {
  type: string;
  recommendedTemp: number;
  description: string;
}

export interface CreateColdStorageRequest {
  productType: string;
  quantity: number;
  tier: StorageTier;
  targetTemperature?: number;
  durationDays?: number;
  notes?: string;
}

// Report Types
export interface SensorReportSummary {
  totalReadings: number;
  avgTemperature: number | null;
  avgHumidity: number | null;
  avgSoilMoisture: number | null;
  minBatteryLevel: number | null;
}

export interface SensorReportAlerts {
  highTempCount: number;
  lowBatteryCount: number;
  offlineEvents: number;
}

export interface DailyAverage {
  date: string;
  temperature: number | null;
  humidity: number | null;
  soilMoisture: number | null;
}

export interface SensorReport {
  period: { start: string; end: string };
  summary: SensorReportSummary;
  alerts: SensorReportAlerts;
  dailyAverages: DailyAverage[];
}

// Sensor Alert Types
export interface SensorAlert {
  sensorId: string;
  sensorName: string;
  type: 'warning' | 'critical';
  message: string;
  value: number;
  threshold: number;
  timestamp: Date;
}