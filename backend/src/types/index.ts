import { UserRole, SensorType, SensorStatus, PaymentStatus, StorageTier, StorageStatus } from './prisma';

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

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    role: UserRole;
    name: string;
    farmName: string;
  };
  token: string;
}

export interface AuthResponseWithRefresh extends AuthResponse {
  refreshToken: string;
  expiresIn: number;
}

export interface SensorReadingData {
  temperature?: number;
  humidity?: number;
  soilMoisture?: number;
  pH?: number;
  batteryLevel?: number;
}

export interface CreateSensorRequest {
  name: string;
  type: SensorType;
  location?: string;
  hubId?: string;
}

export interface UpdateSensorRequest {
  name?: string;
  location?: string;
  status?: SensorStatus;
}

export interface CreatePaymentRequest {
  profileId: string;
  amount: number;
  description: string;
  dueDate: Date;
}

export interface AnalyticsData {
  totalFarmers: number;
  totalSensors: number;
  activeSensors: number;
  totalRevenue: number;
  pendingPayments: number;
  sensorReadingsToday: number;
}

// Cold Storage Types
export interface CreateColdStorageRequest {
  productType: string;
  quantity: number;
  tier: StorageTier;
  targetTemperature?: number;
  durationDays?: number;
  notes?: string;
}

export interface UpdateColdStorageRequest {
  quantity?: number;
  status?: StorageStatus;
  currentTemp?: number;
  notes?: string;
}

export interface ColdStoragePricing {
  ratePerKgPerDay: number;
  quantity: number;
  estimatedDays: number;
  estimatedCost: number;
  currency: string;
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
  period: { start: Date; end: Date };
  summary: SensorReportSummary;
  alerts: SensorReportAlerts;
  dailyAverages: DailyAverage[];
}