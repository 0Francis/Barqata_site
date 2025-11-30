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