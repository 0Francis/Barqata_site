import { apiService } from './api';
import { SensorReport, ApiResponse } from '../types';

export interface UserProfileReport {
  user: {
    id: string;
    name: string;
    email: string;
    farmName: string;
    location?: string;
    farmSize?: number;
    createdAt: string;
  };
  sensors: {
    total: number;
    active: number;
    offline: number;
    warning: number;
  };
  usage: {
    totalReadings: number;
    lastReading?: string;
    avgReadingsPerDay: number;
  };
  coldStorage: {
    hasActiveBooking: boolean;
    totalBookings: number;
    activeBookings: number;
    totalQuantityStored: number;
    totalCharges: number;
  } | null;
  sensorReport: SensorReport | null;
}

export class ReportService {
  async getSensorReport(days: number = 30): Promise<SensorReport> {
    const response = await apiService.get<ApiResponse<SensorReport>>(`/reports/sensors?days=${days}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch sensor report');
  }

  async exportCSV(days: number = 30): Promise<Blob> {
    const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001/api'}/reports/sensors/export?days=${days}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to export CSV');
    }
    
    return response.blob();
  }

  async getSensorStats(sensorId: string, days: number = 7): Promise<any> {
    const response = await apiService.get<ApiResponse<any>>(`/reports/sensors/${sensorId}/stats?days=${days}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch sensor stats');
  }

  async getColdStorageReport(): Promise<any> {
    const response = await apiService.get<ApiResponse<any>>('/reports/cold-storage');
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch cold storage report');
  }

  // Get sample user profile for demo
  async getSampleUserProfile(): Promise<UserProfileReport> {
    const response = await apiService.get<ApiResponse<UserProfileReport>>('/reports/sample-user');
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch user profile');
  }

  // Helper to download CSV
  downloadCSV(blob: Blob, filename: string) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  }
}

export const reportService = new ReportService();
