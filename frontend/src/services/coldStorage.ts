import { apiService } from './api';
import { 
  ColdStorage, 
  ColdStoragePricing, 
  PricingTier, 
  ProductType, 
  CreateColdStorageRequest,
  ApiResponse 
} from '../types';

export class ColdStorageService {
  async getPricingTiers(): Promise<PricingTier[]> {
    const response = await apiService.get<ApiResponse<PricingTier[]>>('/cold-storage/pricing');
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch pricing tiers');
  }

  async getProductTypes(): Promise<ProductType[]> {
    const response = await apiService.get<ApiResponse<ProductType[]>>('/cold-storage/products');
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch product types');
  }

  async calculateCost(quantity: number, tier: string, days: number): Promise<ColdStoragePricing> {
    const response = await apiService.get<ApiResponse<ColdStoragePricing>>(
      `/cold-storage/calculate?quantity=${quantity}&tier=${tier}&days=${days}`
    );
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to calculate cost');
  }

  async createBooking(data: CreateColdStorageRequest): Promise<{ storage: ColdStorage; pricing: ColdStoragePricing }> {
    const response = await apiService.post<ApiResponse<ColdStorage> & { pricing: ColdStoragePricing }>(
      '/cold-storage',
      data
    );
    if (response.success && response.data) {
      return { storage: response.data, pricing: response.pricing };
    }
    throw new Error(response.error || 'Failed to create booking');
  }

  async getActiveStorage(): Promise<ColdStorage[]> {
    const response = await apiService.get<ApiResponse<ColdStorage[]>>('/cold-storage/active');
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch active storage');
  }

  async getAllStorage(): Promise<ColdStorage[]> {
    const response = await apiService.get<ApiResponse<ColdStorage[]>>('/cold-storage/all');
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch storage history');
  }

  async getStorageById(id: string): Promise<ColdStorage> {
    const response = await apiService.get<ApiResponse<ColdStorage>>(`/cold-storage/${id}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Storage not found');
  }

  async completeStorage(id: string): Promise<ColdStorage> {
    const response = await apiService.post<ApiResponse<ColdStorage>>(`/cold-storage/${id}/complete`, {});
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to complete storage');
  }

  async cancelStorage(id: string): Promise<ColdStorage> {
    const response = await apiService.post<ApiResponse<ColdStorage>>(`/cold-storage/${id}/cancel`, {});
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to cancel storage');
  }
}

export const coldStorageService = new ColdStorageService();
