import { useState, useEffect } from 'react';
import { Sensor, SensorReading } from '../types';
import { sensorService } from '../services/sensors';

export function useSensors() {
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadSensors = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await sensorService.getAllSensors();
      setSensors(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load sensors');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSensors();
  }, []);

  const refreshSensors = () => {
    loadSensors();
  };

  return {
    sensors,
    isLoading,
    error,
    refreshSensors,
  };
}

export function useSensor(sensorId: string) {
  const [sensor, setSensor] = useState<Sensor | null>(null);
  const [readings, setReadings] = useState<SensorReading[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadSensor = async () => {
    if (!sensorId) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const [sensorData, readingsData] = await Promise.all([
        sensorService.getSensorById(sensorId),
        sensorService.getSensorReadings(sensorId, 7)
      ]);
      setSensor(sensorData);
      setReadings(readingsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load sensor');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSensor();
  }, [sensorId]);

  const refreshSensor = () => {
    loadSensor();
  };

  return {
    sensor,
    readings,
    isLoading,
    error,
    refreshSensor,
  };
}