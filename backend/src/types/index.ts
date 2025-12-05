import { UserRole, SensorType, SensorStatus, PaymentStatus } from './prisma';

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