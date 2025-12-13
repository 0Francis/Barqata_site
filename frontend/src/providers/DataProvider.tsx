import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Sensor, SensorReading, Farmer, AnalyticsData } from '../types';
import { apiService } from '../services/api';

// Deterministic seed for demo data
const DEMO_SEED = 42;
let seedCounter = DEMO_SEED;

function seededRandom(): number {
  seedCounter = (seedCounter * 1103515245 + 12345) & 0x7fffffff;
  return (seedCounter % 1000) / 1000;
}

function resetSeed() {
  seedCounter = DEMO_SEED;
}

// Demo data generators with deterministic values
function generateDemoSensorReading(sensorType: string, index: number): Partial<SensorReading> {
  const baseTime = Date.now() - index * 3600000;
  return {
    id: `reading-${index}`,
    timestamp: new Date(baseTime).toISOString(),
    humidity: sensorType === 'HUMIDITY' ? 45 + seededRandom() * 40 : null,
    soilMoisture: sensorType === 'SOIL_MOISTURE' ? 30 + seededRandom() * 50 : null,
    pH: sensorType === 'PH' ? 5.5 + seededRandom() * 2.5 : null,
    temperature: null,
    batteryLevel: 60 + seededRandom() * 35
  };
}

function generateDemoSensors(): Sensor[] {
  resetSeed();
  const types = ['SOIL_MOISTURE', 'HUMIDITY', 'PH'] as const;
  const locations = ['Field A', 'Field B', 'Greenhouse', 'North Section', 'South Section'];
  
  return Array.from({ length: 6 }, (_, i) => {
    const type = types[i % 3];
    return {
      id: `sensor-${i + 1}`,
      name: `${type.replace('_', ' ')} Sensor ${i + 1}`,
      type,
      status: seededRandom() > 0.15 ? 'ACTIVE' : 'MAINTENANCE',
      location: locations[i % locations.length],
      farmerId: 'demo-farmer',
      hubId: 'hub-1',
      installedAt: new Date(Date.now() - 30 * 24 * 3600000).toISOString(),
      createdAt: new Date(Date.now() - 30 * 24 * 3600000).toISOString(),
      updatedAt: new Date().toISOString(),
      readings: Array.from({ length: 24 }, (_, j) => generateDemoSensorReading(type, j)) as SensorReading[]
    };
  });
}

function generateDemoAnalytics(): AnalyticsData {
  resetSeed();
  return {
    totalFarmers: 8,
    totalSensors: 24,
    activeSensors: 21,
    totalRevenue: 125000 + Math.floor(seededRandom() * 50000),
    pendingPayments: 3,
    sensorReadingsToday: 450 + Math.floor(seededRandom() * 100)
  };
}

function generateDemoFarmers(): Farmer[] {
  resetSeed();
  const names = ['John Mwangi', 'Mary Wanjiku', 'David Kamau', 'Sarah Odhiambo', 'Peter Gitonga'];
  const farms = ['Green Valley Farm', 'Sunrise Acres', 'Highland Farm', 'Lakeview Farm', 'Mountain View'];
  const locations = ['Nakuru', 'Kiambu', 'Muranga', 'Kisumu', 'Meru'];
  
  return names.map((name, i) => ({
    id: `farmer-${i + 1}`,
    email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
    role: 'FARMER' as const,
    name,
    phone: `+2547${String(i + 1).padStart(8, '0')}`,
    farmName: farms[i],
    farmSize: 15 + Math.floor(seededRandom() * 25),
    location: locations[i],
    createdAt: new Date(Date.now() - (30 + i * 5) * 24 * 3600000).toISOString(),
    updatedAt: new Date().toISOString()
  }));
}

interface SolarData {
  totalGenerated: number;
  irrigationUsage: number;
  coldStorageUsage: number;
  farmerDistribution: number;
  utilizationPercent: number;
}

function generateDemoSolarData(): SolarData {
  resetSeed();
  const totalGenerated = 180 + seededRandom() * 70;
  const irrigationUsage = totalGenerated * (0.25 + seededRandom() * 0.1);
  const coldStorageUsage = totalGenerated * (0.35 + seededRandom() * 0.1);
  const farmerDistribution = totalGenerated * (0.2 + seededRandom() * 0.1);
  const totalUsed = irrigationUsage + coldStorageUsage + farmerDistribution;
  
  return {
    totalGenerated: Number(totalGenerated.toFixed(2)),
    irrigationUsage: Number(irrigationUsage.toFixed(2)),
    coldStorageUsage: Number(coldStorageUsage.toFixed(2)),
    farmerDistribution: Number(farmerDistribution.toFixed(2)),
    utilizationPercent: Number(((totalUsed / totalGenerated) * 100).toFixed(2))
  };
}

interface ColdStorageUnit {
  id: string;
  name: string;
  location: string;
  capacity: number;
  targetTemperature: number;
  currentTemp: number;
  currentHumidity: number;
  status: 'OPERATIONAL' | 'ALERT' | 'MAINTENANCE';
}

function generateDemoColdStorageUnits(): ColdStorageUnit[] {
  resetSeed();
  return [
    {
      id: 'unit-1',
      name: 'Cold Storage Unit A',
      location: 'Main Facility - Section 1',
      capacity: 5000,
      targetTemperature: -18,
      currentTemp: -17.5 + (seededRandom() - 0.5) * 2,
      currentHumidity: 85 + (seededRandom() - 0.5) * 10,
      status: 'OPERATIONAL'
    },
    {
      id: 'unit-2',
      name: 'Cold Storage Unit B',
      location: 'Main Facility - Section 2',
      capacity: 3000,
      targetTemperature: -20,
      currentTemp: -19.8 + (seededRandom() - 0.5) * 2,
      currentHumidity: 82 + (seededRandom() - 0.5) * 10,
      status: 'OPERATIONAL'
    },
    {
      id: 'unit-3',
      name: 'Chiller Unit C',
      location: 'Annex Building',
      capacity: 2000,
      targetTemperature: 4,
      currentTemp: 4.2 + (seededRandom() - 0.5) * 3,
      currentHumidity: 90 + (seededRandom() - 0.5) * 8,
      status: seededRandom() > 0.8 ? 'ALERT' : 'OPERATIONAL'
    }
  ];
}

// Context types
interface DataContextType {
  // App mode
  isDemo: boolean;
  
  // Sensors
  sensors: Sensor[];
  sensorsLoading: boolean;
  sensorsError: string | null;
  refreshSensors: () => Promise<void>;
  
  // Live readings (for real-time simulation)
  liveReadings: Map<string, SensorReading>;
  
  // Analytics
  analytics: AnalyticsData | null;
  analyticsLoading: boolean;
  
  // Farmers
  farmers: Farmer[];
  farmersLoading: boolean;
  
  // Solar
  solarData: SolarData | null;
  solarLoading: boolean;
  
  // Cold Storage
  coldStorageUnits: ColdStorageUnit[];
  coldStorageLoading: boolean;
  
  // Refresh interval
  refreshInterval: number;
  setRefreshInterval: (ms: number) => void;
}

const DataContext = createContext<DataContextType | null>(null);

interface DataProviderProps {
  children: ReactNode;
  demoMode?: boolean;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children, demoMode = true }) => {
  const [isDemo] = useState(demoMode);
  const [refreshInterval, setRefreshInterval] = useState(5000);
  
  // Sensors state
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [sensorsLoading, setSensorsLoading] = useState(true);
  const [sensorsError, setSensorsError] = useState<string | null>(null);
  const [liveReadings, setLiveReadings] = useState<Map<string, SensorReading>>(new Map());
  
  // Analytics state
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  
  // Farmers state
  const [farmers, setFarmers] = useState<Farmer[]>([]);
  const [farmersLoading, setFarmersLoading] = useState(true);
  
  // Solar state
  const [solarData, setSolarData] = useState<SolarData | null>(null);
  const [solarLoading, setSolarLoading] = useState(true);
  
  // Cold storage state
  const [coldStorageUnits, setColdStorageUnits] = useState<ColdStorageUnit[]>([]);
  const [coldStorageLoading, setColdStorageLoading] = useState(true);

  // Load sensors
  const refreshSensors = useCallback(async () => {
    setSensorsLoading(true);
    setSensorsError(null);
    
    try {
      if (isDemo) {
        const demoSensors = generateDemoSensors();
        setSensors(demoSensors);
        
        // Initialize live readings
        const initialReadings = new Map<string, SensorReading>();
        demoSensors.forEach(sensor => {
          if (sensor.readings.length > 0) {
            initialReadings.set(sensor.id, sensor.readings[0]);
          }
        });
        setLiveReadings(initialReadings);
      } else {
        const response = await apiService.get<{ success: boolean; data: Sensor[] }>('/sensors');
        if (response.success && response.data) {
          setSensors(response.data);
        }
      }
    } catch (err) {
      setSensorsError(err instanceof Error ? err.message : 'Failed to load sensors');
    } finally {
      setSensorsLoading(false);
    }
  }, [isDemo]);

  // Load analytics
  const loadAnalytics = useCallback(async () => {
    setAnalyticsLoading(true);
    try {
      if (isDemo) {
        setAnalytics(generateDemoAnalytics());
      } else {
        const response = await apiService.get<{ success: boolean; data: AnalyticsData }>('/admin/analytics');
        if (response.success && response.data) {
          setAnalytics(response.data);
        }
      }
    } catch (err) {
      console.error('Failed to load analytics:', err);
    } finally {
      setAnalyticsLoading(false);
    }
  }, [isDemo]);

  // Load farmers
  const loadFarmers = useCallback(async () => {
    setFarmersLoading(true);
    try {
      if (isDemo) {
        setFarmers(generateDemoFarmers());
      } else {
        const response = await apiService.get<{ success: boolean; data: Farmer[] }>('/farmers');
        if (response.success && response.data) {
          setFarmers(response.data);
        }
      }
    } catch (err) {
      console.error('Failed to load farmers:', err);
    } finally {
      setFarmersLoading(false);
    }
  }, [isDemo]);

  // Load solar data
  const loadSolarData = useCallback(async () => {
    setSolarLoading(true);
    try {
      if (isDemo) {
        setSolarData(generateDemoSolarData());
      } else {
        const response = await apiService.get<{ success: boolean; data: { today: SolarData } }>('/solar/overview');
        if (response.success && response.data) {
          setSolarData(response.data.today);
        }
      }
    } catch (err) {
      console.error('Failed to load solar data:', err);
    } finally {
      setSolarLoading(false);
    }
  }, [isDemo]);

  // Load cold storage
  const loadColdStorage = useCallback(async () => {
    setColdStorageLoading(true);
    try {
      if (isDemo) {
        setColdStorageUnits(generateDemoColdStorageUnits());
      } else {
        const response = await apiService.get<{ success: boolean; data: ColdStorageUnit[] }>('/cold-storage-monitoring/units');
        if (response.success && response.data) {
          setColdStorageUnits(response.data);
        }
      }
    } catch (err) {
      console.error('Failed to load cold storage:', err);
    } finally {
      setColdStorageLoading(false);
    }
  }, [isDemo]);

  // Initial load
  useEffect(() => {
    refreshSensors();
    loadAnalytics();
    loadFarmers();
    loadSolarData();
    loadColdStorage();
  }, [refreshSensors, loadAnalytics, loadFarmers, loadSolarData, loadColdStorage]);

  // Real-time simulation for demo mode
  useEffect(() => {
    if (!isDemo || sensors.length === 0) return;

    const interval = setInterval(() => {
      setLiveReadings(prev => {
        const updated = new Map(prev);
        sensors.forEach(sensor => {
          const currentReading = prev.get(sensor.id);
          if (currentReading) {
            // Simulate small variations
            const variation = (Math.random() - 0.5) * 2;
            updated.set(sensor.id, {
              ...currentReading,
              id: `live-${Date.now()}`,
              timestamp: new Date().toISOString(),
              humidity: currentReading.humidity !== null ? Math.max(20, Math.min(95, currentReading.humidity + variation)) : null,
              soilMoisture: currentReading.soilMoisture !== null ? Math.max(10, Math.min(90, currentReading.soilMoisture + variation)) : null,
              pH: currentReading.pH !== null ? Math.max(4, Math.min(9, currentReading.pH + variation * 0.1)) : null,
              batteryLevel: currentReading.batteryLevel !== null ? Math.max(0, Math.min(100, currentReading.batteryLevel - 0.01)) : null
            });
          }
        });
        return updated;
      });
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [isDemo, sensors, refreshInterval]);

  const value: DataContextType = {
    isDemo,
    sensors,
    sensorsLoading,
    sensorsError,
    refreshSensors,
    liveReadings,
    analytics,
    analyticsLoading,
    farmers,
    farmersLoading,
    solarData,
    solarLoading,
    coldStorageUnits,
    coldStorageLoading,
    refreshInterval,
    setRefreshInterval
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

// Convenience hooks
export function useSensorsData() {
  const { sensors, sensorsLoading, sensorsError, refreshSensors, liveReadings } = useData();
  return { sensors, isLoading: sensorsLoading, error: sensorsError, refreshSensors, liveReadings };
}

export function useAnalyticsData() {
  const { analytics, analyticsLoading } = useData();
  return { analytics, isLoading: analyticsLoading };
}

export function useFarmersData() {
  const { farmers, farmersLoading } = useData();
  return { farmers, isLoading: farmersLoading };
}

export function useSolarData() {
  const { solarData, solarLoading } = useData();
  return { solarData, isLoading: solarLoading };
}

export function useColdStorageData() {
  const { coldStorageUnits, coldStorageLoading } = useData();
  return { coldStorageUnits, isLoading: coldStorageLoading };
}
