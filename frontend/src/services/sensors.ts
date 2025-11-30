import { apiService } from './api';
import { Sensor, SensorReading, ApiResponse, PaginatedResponse } from '../types';

export class SensorService {
  async getAllSensors(): Promise<Sensor[]> {
    const response = await apiService.get<ApiResponse<Sensor[]>>('/sensors');
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch sensors');
  }

  async getSensorById(id: string): Promise<Sensor> {
    const response = await apiService.get<ApiResponse<Sensor>>(`/sensors/${id}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Sensor not found');
  }

  async getSensorReadings(id: string, days: number = 7): Promise<SensorReading[]> {
    const response = await apiService.get<ApiResponse<SensorReading[]>>(
      `/sensors/${id}/readings?days=${days}`
    );
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch sensor readings');
  }

  async createSensor(data: {
    name: string;
    type: string;
    location?: string;
    hubId?: string;
  }): Promise<Sensor> {
    const response = await apiService.post<ApiResponse<Sensor>>('/sensors', data);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to create sensor');
  }

  async updateSensor(id: string, data: Partial<Sensor>): Promise<Sensor> {
    const response = await apiService.put<ApiResponse<Sensor>>(`/sensors/${id}`, data);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to update sensor');
  }

  async addSensorReading(id: string, data: Partial<SensorReading>): Promise<SensorReading> {
    const response = await apiService.post<ApiResponse<SensorReading>>(
      `/sensors/${id}/readings`,
      data
    );
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to add reading');
  }
}

export const sensorService = new SensorService();