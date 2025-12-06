import { useState, useEffect, useCallback } from 'react';
import { Sensor, SensorReading, SensorAlert } from '../types';

interface SensorThresholds {
  temperature: { min: number; max: number; critical: number };
  humidity: { min: number; max: number };
  soilMoisture: { min: number; max: number };
  batteryLevel: { critical: number };
}

const DEFAULT_THRESHOLDS: SensorThresholds = {
  temperature: { min: 5, max: 35, critical: 40 },
  humidity: { min: 30, max: 90 },
  soilMoisture: { min: 20, max: 80 },
  batteryLevel: { critical: 15 }
};

export type SimulatedSensorStatus = 'ACTIVE' | 'OFFLINE' | 'WARNING';

export function useSensorSimulation(
  sensors: Sensor[],
  intervalMs: number = 5000,
  enabled: boolean = true
) {
  const [liveReadings, setLiveReadings] = useState<Map<string, SensorReading>>(new Map());
  const [alerts, setAlerts] = useState<SensorAlert[]>([]);
  const [sensorStatuses, setSensorStatuses] = useState<Map<string, SimulatedSensorStatus>>(new Map());
  const [isSimulating, setIsSimulating] = useState(false);

  const checkThresholds = useCallback((sensor: Sensor, reading: SensorReading): SensorAlert[] => {
    const newAlerts: SensorAlert[] = [];
    const thresholds = DEFAULT_THRESHOLDS;

    // Temperature checks
    if (reading.temperature !== null) {
      if (reading.temperature >= thresholds.temperature.critical) {
        newAlerts.push({
          sensorId: sensor.id,
          sensorName: sensor.name,
          type: 'critical',
          message: `CRITICAL: Temperature too high! (${reading.temperature.toFixed(1)}°C)`,
          value: reading.temperature,
          threshold: thresholds.temperature.critical,
          timestamp: new Date()
        });
      } else if (reading.temperature > thresholds.temperature.max) {
        newAlerts.push({
          sensorId: sensor.id,
          sensorName: sensor.name,
          type: 'warning',
          message: `Warning: Temperature above optimal (${reading.temperature.toFixed(1)}°C)`,
          value: reading.temperature,
          threshold: thresholds.temperature.max,
          timestamp: new Date()
        });
      } else if (reading.temperature < thresholds.temperature.min) {
        newAlerts.push({
          sensorId: sensor.id,
          sensorName: sensor.name,
          type: 'warning',
          message: `Warning: Temperature below optimal (${reading.temperature.toFixed(1)}°C)`,
          value: reading.temperature,
          threshold: thresholds.temperature.min,
          timestamp: new Date()
        });
      }
    }

    // Humidity checks
    if (reading.humidity !== null) {
      if (reading.humidity > thresholds.humidity.max) {
        newAlerts.push({
          sensorId: sensor.id,
          sensorName: sensor.name,
          type: 'warning',
          message: `Warning: Humidity too high (${reading.humidity.toFixed(1)}%)`,
          value: reading.humidity,
          threshold: thresholds.humidity.max,
          timestamp: new Date()
        });
      } else if (reading.humidity < thresholds.humidity.min) {
        newAlerts.push({
          sensorId: sensor.id,
          sensorName: sensor.name,
          type: 'warning',
          message: `Warning: Humidity too low (${reading.humidity.toFixed(1)}%)`,
          value: reading.humidity,
          threshold: thresholds.humidity.min,
          timestamp: new Date()
        });
      }
    }

    // Soil moisture checks
    if (reading.soilMoisture !== null) {
      if (reading.soilMoisture < thresholds.soilMoisture.min) {
        newAlerts.push({
          sensorId: sensor.id,
          sensorName: sensor.name,
          type: 'warning',
          message: `Warning: Soil too dry (${reading.soilMoisture.toFixed(1)}%)`,
          value: reading.soilMoisture,
          threshold: thresholds.soilMoisture.min,
          timestamp: new Date()
        });
      } else if (reading.soilMoisture > thresholds.soilMoisture.max) {
        newAlerts.push({
          sensorId: sensor.id,
          sensorName: sensor.name,
          type: 'warning',
          message: `Warning: Soil too wet (${reading.soilMoisture.toFixed(1)}%)`,
          value: reading.soilMoisture,
          threshold: thresholds.soilMoisture.max,
          timestamp: new Date()
        });
      }
    }

    // Battery level check
    if (reading.batteryLevel !== null && reading.batteryLevel < thresholds.batteryLevel.critical) {
      newAlerts.push({
        sensorId: sensor.id,
        sensorName: sensor.name,
        type: 'critical',
        message: `Low battery warning (${reading.batteryLevel.toFixed(0)}%)`,
        value: reading.batteryLevel,
        threshold: thresholds.batteryLevel.critical,
        timestamp: new Date()
      });
    }

    return newAlerts;
  }, []);

  // Simulate sensor reading generation
  const generateSimulatedReading = useCallback((sensor: Sensor): SensorReading => {
    // Base values with realistic fluctuation
    const baseTemp = 25 + (Math.random() - 0.5) * 15; // 17.5-32.5°C normally
    const shouldSpike = Math.random() < 0.08; // 8% chance of spike
    const shouldDrop = Math.random() < 0.05; // 5% chance of drop
    
    let temperature: number | null = null;
    let humidity: number | null = null;
    let soilMoisture: number | null = null;
    let pH: number | null = null;

    // Generate values based on sensor type
    if (sensor.type === 'TEMPERATURE' || sensor.type === 'MULTI_PARAMETER') {
      temperature = shouldSpike ? baseTemp + 18 : shouldDrop ? baseTemp - 15 : baseTemp;
    }
    
    if (sensor.type === 'HUMIDITY' || sensor.type === 'MULTI_PARAMETER') {
      humidity = 50 + (Math.random() - 0.5) * 40; // 30-70% normally
      if (shouldSpike) humidity = 95;
      if (shouldDrop) humidity = 20;
    }
    
    if (sensor.type === 'SOIL_MOISTURE' || sensor.type === 'MULTI_PARAMETER') {
      soilMoisture = 50 + (Math.random() - 0.5) * 30; // 35-65% normally
      if (shouldSpike) soilMoisture = 90;
      if (shouldDrop) soilMoisture = 10;
    }
    
    if (sensor.type === 'PH' || sensor.type === 'MULTI_PARAMETER') {
      pH = 6.5 + (Math.random() - 0.5) * 1.5; // 5.75-7.25 normally
    }

    // Battery slowly decreases with occasional low readings
    const batteryLevel = Math.random() < 0.03 ? 10 + Math.random() * 8 : 40 + Math.random() * 60;

    return {
      id: `sim-${Date.now()}-${sensor.id}`,
      sensorId: sensor.id,
      temperature,
      humidity,
      soilMoisture,
      pH,
      batteryLevel,
      timestamp: new Date().toISOString()
    };
  }, []);

  useEffect(() => {
    if (!enabled || sensors.length === 0) {
      setIsSimulating(false);
      return;
    }

    setIsSimulating(true);

    const interval = setInterval(() => {
      const newReadings = new Map<string, SensorReading>();
      const newStatuses = new Map<string, SimulatedSensorStatus>();
      const allAlerts: SensorAlert[] = [];

      sensors.forEach(sensor => {
        // Simulate occasional offline status (3% chance)
        const isOffline = Math.random() < 0.03;
        
        if (isOffline) {
          newStatuses.set(sensor.id, 'OFFLINE');
          // Keep last reading if available
          const lastReading = liveReadings.get(sensor.id);
          if (lastReading) {
            newReadings.set(sensor.id, lastReading);
          }
        } else {
          const reading = generateSimulatedReading(sensor);
          newReadings.set(sensor.id, reading);
          
          const sensorAlerts = checkThresholds(sensor, reading);
          allAlerts.push(...sensorAlerts);
          
          newStatuses.set(sensor.id, sensorAlerts.length > 0 ? 'WARNING' : 'ACTIVE');
        }
      });

      setLiveReadings(newReadings);
      setSensorStatuses(newStatuses);
      
      // Update alerts: remove alerts for sensors that are now normal, add new alerts
      setAlerts(prev => {
        // Get sensor IDs that currently have alerts
        const sensorsWithNewAlerts = new Set(allAlerts.map(a => a.sensorId));
        
        // Filter out old alerts for sensors that are now back to normal
        // Keep alerts only if the sensor still has an issue OR it's a different sensor
        const filteredOldAlerts = prev.filter(oldAlert => {
          // If this sensor has new alerts, remove old ones (will be replaced)
          if (sensorsWithNewAlerts.has(oldAlert.sensorId)) {
            return false;
          }
          // If this sensor is now ACTIVE (normal), remove its alerts
          const currentStatus = newStatuses.get(oldAlert.sensorId);
          if (currentStatus === 'ACTIVE') {
            return false;
          }
          // Keep alerts for offline sensors or sensors not in current batch
          return true;
        });
        
        // Combine new alerts with filtered old alerts
        return [...allAlerts, ...filteredOldAlerts].slice(0, 50);
      });
    }, intervalMs);

    return () => {
      clearInterval(interval);
      setIsSimulating(false);
    };
  }, [sensors, intervalMs, enabled, generateSimulatedReading, checkThresholds, liveReadings]);

  const clearAlerts = useCallback(() => setAlerts([]), []);
  
  const dismissAlert = useCallback((index: number) => {
    setAlerts(prev => prev.filter((_, i) => i !== index));
  }, []);

  const getLatestReading = useCallback((sensorId: string): SensorReading | undefined => {
    return liveReadings.get(sensorId);
  }, [liveReadings]);

  const getSensorStatus = useCallback((sensorId: string): SimulatedSensorStatus => {
    return sensorStatuses.get(sensorId) || 'ACTIVE';
  }, [sensorStatuses]);

  return {
    liveReadings,
    sensorStatuses,
    alerts,
    isSimulating,
    clearAlerts,
    dismissAlert,
    getLatestReading,
    getSensorStatus
  };
}
