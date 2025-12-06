import prisma from '../config/database';
import { StorageTier, StorageStatus } from '../types/prisma';
import { CreateColdStorageRequest, UpdateColdStorageRequest, ColdStoragePricing } from '../types';

export class ColdStorageService {
  
  // Tier-based pricing per kilo per day (KES)
  getColdStorageRate(tier: StorageTier): number {
    switch (tier) {
      case StorageTier.PILOT:
        return 5;  // KES per kilo per day - Basic storage for small farmers
      case StorageTier.GROWTH:
        return 10; // KES per kilo per day - Priority access for medium farmers
      case StorageTier.ANCHOR:
        return 20; // KES per kilo per day - Premium features for large farmers
      default:
        return 10; // Safe fallback
    }
  }

  // Calculate estimated cost
  calculateStorageCost(quantity: number, tier: StorageTier, days: number): number {
    const rate = this.getColdStorageRate(tier);
    return quantity * rate * days;
  }

  // Get recommended temperature by product type
  getRecommendedTemperature(productType: string): number {
    const temps: Record<string, number> = {
      'vegetables': 4,
      'fruits': 2,
      'dairy': 2,
      'meat': -2,
      'fish': -18,
      'flowers': 4,
      'grains': 10,
      'herbs': 4,
      'default': 4
    };
    return temps[productType.toLowerCase()] ?? temps['default'];
  }

  // Get all product types with recommended temperatures
  getProductTypes() {
    return [
      { type: 'vegetables', recommendedTemp: 4, description: 'Fresh vegetables' },
      { type: 'fruits', recommendedTemp: 2, description: 'Fresh fruits' },
      { type: 'dairy', recommendedTemp: 2, description: 'Milk, cheese, yogurt' },
      { type: 'meat', recommendedTemp: -2, description: 'Fresh meat products' },
      { type: 'fish', recommendedTemp: -18, description: 'Fish and seafood' },
      { type: 'flowers', recommendedTemp: 4, description: 'Cut flowers' },
      { type: 'grains', recommendedTemp: 10, description: 'Grains and cereals' },
      { type: 'herbs', recommendedTemp: 4, description: 'Fresh herbs' }
    ];
  }

  // Get pricing tiers
  getPricingTiers() {
    return [
      { 
        tier: StorageTier.PILOT, 
        name: 'Pilot',
        ratePerKgPerDay: 5, 
        description: 'Basic storage for small farmers',
        features: ['Standard temperature control', 'Basic monitoring', 'Email alerts']
      },
      { 
        tier: StorageTier.GROWTH, 
        name: 'Growth',
        ratePerKgPerDay: 10, 
        description: 'Priority access for medium farmers',
        features: ['Advanced temperature control', 'Real-time monitoring', 'SMS & Email alerts', 'Priority support']
      },
      { 
        tier: StorageTier.ANCHOR, 
        name: 'Anchor',
        ratePerKgPerDay: 20, 
        description: 'Premium features for large farmers',
        features: ['Precision temperature control', '24/7 monitoring', 'Instant alerts', 'Dedicated support', 'Insurance coverage']
      }
    ];
  }

  async createStorageBooking(farmerId: string, data: CreateColdStorageRequest) {
    const rate = this.getColdStorageRate(data.tier);
    const estimatedDays = data.durationDays || 7;
    const estimatedCost = this.calculateStorageCost(data.quantity, data.tier, estimatedDays);
    const targetTemp = data.targetTemperature ?? this.getRecommendedTemperature(data.productType);
    
    const storage = await prisma.coldStorage.create({
      data: {
        farmerId,
        productType: data.productType,
        quantity: data.quantity,
        tier: data.tier,
        temperature: targetTemp,
        currentTemp: targetTemp, // Initialize to target
        endDate: new Date(Date.now() + estimatedDays * 24 * 60 * 60 * 1000),
        totalCharge: estimatedCost,
        notes: data.notes
      }
    });

    const pricing: ColdStoragePricing = {
      ratePerKgPerDay: rate,
      quantity: data.quantity,
      estimatedDays,
      estimatedCost,
      currency: 'KES'
    };

    return {
      success: true,
      data: storage,
      pricing,
      message: 'Cold storage booking created successfully'
    };
  }

  async getStorageById(id: string) {
    const storage = await prisma.coldStorage.findUnique({
      where: { id },
      include: { farmer: { select: { email: true, profile: { select: { name: true, farmName: true } } } } }
    });

    if (!storage) {
      throw new Error('Storage booking not found');
    }

    return {
      success: true,
      data: storage
    };
  }

  async getActiveStorage(farmerId: string) {
    const storage = await prisma.coldStorage.findMany({
      where: { farmerId, status: StorageStatus.ACTIVE },
      orderBy: { createdAt: 'desc' }
    });

    return {
      success: true,
      data: storage
    };
  }

  async getAllStorageByFarmer(farmerId: string) {
    const storage = await prisma.coldStorage.findMany({
      where: { farmerId },
      orderBy: { createdAt: 'desc' }
    });

    return {
      success: true,
      data: storage
    };
  }

  async updateStorage(id: string, data: UpdateColdStorageRequest) {
    const storage = await prisma.coldStorage.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date()
      }
    });

    return {
      success: true,
      data: storage,
      message: 'Storage updated successfully'
    };
  }

  async updateStorageCharge(storageId: string) {
    const storage = await prisma.coldStorage.findUnique({ where: { id: storageId } });
    if (!storage) throw new Error('Storage not found');

    const daysStored = Math.ceil(
      (Date.now() - storage.startDate.getTime()) / (24 * 60 * 60 * 1000)
    );
    const rate = this.getColdStorageRate(storage.tier as StorageTier);
    const totalCharge = storage.quantity * rate * daysStored;

    const updated = await prisma.coldStorage.update({
      where: { id: storageId },
      data: { totalCharge }
    });

    return {
      success: true,
      data: updated,
      calculation: {
        daysStored,
        ratePerKgPerDay: rate,
        quantity: storage.quantity,
        totalCharge
      }
    };
  }

  async completeStorage(id: string) {
    // Calculate final charge before completing
    await this.updateStorageCharge(id);
    
    const storage = await prisma.coldStorage.update({
      where: { id },
      data: {
        status: StorageStatus.COMPLETED,
        endDate: new Date()
      }
    });

    return {
      success: true,
      data: storage,
      message: 'Storage completed successfully'
    };
  }

  async cancelStorage(id: string) {
    const storage = await prisma.coldStorage.update({
      where: { id },
      data: {
        status: StorageStatus.CANCELLED,
        endDate: new Date()
      }
    });

    return {
      success: true,
      data: storage,
      message: 'Storage cancelled'
    };
  }

  // Simulate temperature monitoring (for demo purposes)
  async simulateTemperatureUpdate(id: string) {
    const storage = await prisma.coldStorage.findUnique({ where: { id } });
    if (!storage || !storage.temperature) return null;

    // Simulate slight temperature fluctuation around target
    const fluctuation = (Math.random() - 0.5) * 2; // +/- 1 degree
    const newTemp = storage.temperature + fluctuation;

    const updated = await prisma.coldStorage.update({
      where: { id },
      data: { currentTemp: newTemp }
    });

    return {
      success: true,
      data: updated,
      alert: Math.abs(newTemp - storage.temperature) > 3 ? {
        type: 'warning',
        message: `Temperature deviation detected: ${newTemp.toFixed(1)}°C (target: ${storage.temperature}°C)`
      } : null
    };
  }
}

export const coldStorageService = new ColdStorageService();
