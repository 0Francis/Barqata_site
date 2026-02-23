import { useState, useEffect, useCallback } from 'react';
import { SensorReading, Alert, sensorThresholds } from '@/lib/mock-data';

function getStatus(type: SensorReading['type'], value: number): SensorReading['status'] {
  const t = sensorThresholds[type];
  if (value < t.criticalMin || value > t.criticalMax) return 'critical';
  if (value < t.min || value > t.max) return 'warning';
  return 'normal';
}

function randomInRange(min: number, max: number) {
  return min + Math.random() * (max - min);
}

const sensorDefs = [
  { id: 's1', name: 'Field A - Moisture', type: 'soil_moisture' as const, unit: '%', location: 'Field A', farmerId: '1' },
  { id: 's2', name: 'Field A - Humidity', type: 'humidity' as const, unit: '%', location: 'Field A', farmerId: '1' },
  { id: 's3', name: 'Field B - pH', type: 'ph' as const, unit: 'pH', location: 'Field B', farmerId: '1' },
  { id: 's4', name: 'Field B - Moisture', type: 'soil_moisture' as const, unit: '%', location: 'Field B', farmerId: '2' },
  { id: 's5', name: 'Field C - Humidity', type: 'humidity' as const, unit: '%', location: 'Field C', farmerId: '3' },
  { id: 's6', name: 'Solar Battery', type: 'battery' as const, unit: '%', location: 'Solar Hub', farmerId: '1' },
];

export function useSensorSimulation(intervalMs = 5000) {
  const [sensors, setSensors] = useState<SensorReading[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  const generateReadings = useCallback(() => {
    const now = new Date();
    return sensorDefs.map(s => {
      let value: number;
      switch (s.type) {
        case 'soil_moisture': value = randomInRange(25, 85); break;
        case 'humidity': value = randomInRange(40, 95); break;
        case 'ph': value = randomInRange(5.5, 7.5); break;
        case 'battery': value = randomInRange(15, 100); break;
      }
      const status = getStatus(s.type, value);
      return { ...s, value: Math.round(value * 10) / 10, status, timestamp: now };
    });
  }, []);

  useEffect(() => {
    const readings = generateReadings();
    setSensors(readings);

    const interval = setInterval(() => {
      const newReadings = generateReadings();
      setSensors(newReadings);

      const newAlerts: Alert[] = [];
      newReadings.forEach(r => {
        if (r.status !== 'normal') {
          newAlerts.push({
            id: `alert-${r.id}-${Date.now()}`,
            message: `${r.name}: ${r.value}${r.unit} is ${r.status}`,
            severity: r.status === 'critical' ? 'critical' : 'warning',
            timestamp: new Date(),
            read: false,
            sensorId: r.id,
          });
        }
      });
      if (newAlerts.length > 0) {
        setAlerts(prev => [...newAlerts, ...prev].slice(0, 20));
      }
    }, intervalMs);

    return () => clearInterval(interval);
  }, [generateReadings, intervalMs]);

  const dismissAlert = (id: string) => setAlerts(prev => prev.filter(a => a.id !== id));
  const markAlertRead = (id: string) => setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));

  return { sensors, alerts, dismissAlert, markAlertRead };
}
