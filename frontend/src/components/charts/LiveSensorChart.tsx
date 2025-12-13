import React, { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { SensorReading } from '../../types';

interface LiveSensorChartProps {
  liveReading?: SensorReading;
  historicalReadings?: SensorReading[];
  dataKey: 'temperature' | 'humidity' | 'soilMoisture' | 'batteryLevel';
  title?: string;
  maxDataPoints?: number;
  thresholds?: { warning?: number; critical?: number };
}

interface ChartDataPoint {
  time: string;
  value: number | null;
  timestamp: number;
}

export const LiveSensorChart: React.FC<LiveSensorChartProps> = ({
  liveReading,
  historicalReadings = [],
  dataKey,
  title,
  maxDataPoints = 20,
  thresholds
}) => {
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);

  // Initialize with historical data
  useEffect(() => {
    if (historicalReadings.length > 0) {
      const initialData = historicalReadings
        .slice(0, maxDataPoints)
        .reverse()
        .map(reading => ({
          time: new Date(reading.timestamp).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit'
          }),
          value: reading[dataKey] ?? null,
          timestamp: new Date(reading.timestamp).getTime()
        }));
      setChartData(initialData);
    }
  }, [historicalReadings, dataKey, maxDataPoints]);

  // Add live readings as they come in
  useEffect(() => {
    if (liveReading && liveReading[dataKey] !== null && liveReading[dataKey] !== undefined) {
      const newPoint: ChartDataPoint = {
        time: new Date().toLocaleTimeString([], { 
          hour: '2-digit', 
          minute: '2-digit',
          second: '2-digit'
        }),
        value: liveReading[dataKey] ?? null,
        timestamp: Date.now()
      };

      setChartData(prev => {
        // Avoid duplicate timestamps
        const lastPoint = prev[prev.length - 1];
        if (lastPoint && Math.abs(lastPoint.timestamp - newPoint.timestamp) < 1000) {
          return prev;
        }
        
        const updated = [...prev, newPoint];
        // Keep only the last maxDataPoints
        return updated.slice(-maxDataPoints);
      });
    }
  }, [liveReading, dataKey, maxDataPoints]);

  const getUnit = () => {
    switch (dataKey) {
      case 'temperature': return '°C';
      case 'humidity': return '%';
      case 'soilMoisture': return '%';
      case 'batteryLevel': return '%';
      default: return '';
    }
  };

  const getColor = () => {
    switch (dataKey) {
      case 'temperature': return '#ef4444';
      case 'humidity': return '#3b82f6';
      case 'soilMoisture': return '#22c55e';
      case 'batteryLevel': return '#f59e0b';
      default: return '#4CAF50';
    }
  };

  const getLabel = () => {
    switch (dataKey) {
      case 'temperature': return 'Temperature';
      case 'humidity': return 'Humidity';
      case 'soilMoisture': return 'Soil Moisture';
      case 'batteryLevel': return 'Battery';
      default: return 'Value';
    }
  };

  // Calculate Y-axis domain with some padding
  const yDomain = useMemo(() => {
    const values = chartData.map(d => d.value).filter((v): v is number => v !== null);
    if (values.length === 0) return [0, 100];
    const min = Math.min(...values);
    const max = Math.max(...values);
    const padding = (max - min) * 0.1 || 5;
    return [Math.floor(min - padding), Math.ceil(max + padding)];
  }, [chartData]);

  // Get current value for display
  const currentValue = chartData.length > 0 ? chartData[chartData.length - 1].value : null;

  if (chartData.length === 0) {
    return (
      <div 
        className="bg-white rounded-lg p-3 sm:p-4"
        role="region"
        aria-label={title ? `${title} - waiting for data` : 'Live sensor chart - waiting for data'}
      >
        {title && <h4 className="text-xs sm:text-sm font-semibold mb-2 text-gray-700">{title}</h4>}
        <div className="flex items-center justify-center h-24 sm:h-32 text-gray-400 text-xs sm:text-sm">
          <span role="status" aria-live="polite">Waiting for data...</span>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="bg-white rounded-lg p-3 sm:p-4"
      role="region"
      aria-label={title ? `${title} live chart` : 'Live sensor chart'}
    >
      <div className="flex items-center justify-between mb-2 gap-2">
        {title && <h4 className="text-xs sm:text-sm font-semibold text-gray-700 truncate">{title}</h4>}
        {currentValue !== null && (
          <div 
            className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0"
            role="status"
            aria-live="polite"
            aria-label={`Current ${getLabel()}: ${currentValue.toFixed(1)} ${getUnit()}`}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: getColor() }}></span>
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: getColor() }}></span>
            </span>
            <span className="text-sm sm:text-lg font-bold tabular-nums" style={{ color: getColor() }}>
              {currentValue.toFixed(1)}{getUnit()}
            </span>
          </div>
        )}
      </div>
      <div className="-mx-1 sm:mx-0">
        <ResponsiveContainer width="100%" height={120}>
          <LineChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="time" 
              tick={{ fontSize: 9 }}
              interval="preserveStartEnd"
              stroke="#9ca3af"
              tickLine={false}
            />
            <YAxis 
              domain={yDomain}
              tick={{ fontSize: 9 }}
              stroke="#9ca3af"
              tickLine={false}
              axisLine={false}
              width={30}
              tickFormatter={(value) => `${value}`}
            />
            <Tooltip 
              formatter={(value: number) => [`${value?.toFixed(1)} ${getUnit()}`, getLabel()]}
              contentStyle={{ fontSize: 11, borderRadius: 6, padding: '6px 10px' }}
            />
            {thresholds?.warning && (
              <ReferenceLine 
                y={thresholds.warning} 
                stroke="#f59e0b" 
                strokeDasharray="5 5"
                label={{ value: 'Warning', fontSize: 9, fill: '#f59e0b', position: 'right' }}
              />
            )}
            {thresholds?.critical && (
              <ReferenceLine 
                y={thresholds.critical} 
                stroke="#ef4444" 
                strokeDasharray="5 5"
                label={{ value: 'Critical', fontSize: 9, fill: '#ef4444', position: 'right' }}
              />
            )}
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke={getColor()}
              strokeWidth={2}
              dot={false}
              isAnimationActive={true}
              animationDuration={300}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      {/* Screen reader summary */}
      <p className="sr-only">
        Live {getLabel()} readings. Current value: {currentValue?.toFixed(1)} {getUnit()}.
        {thresholds?.warning && ` Warning threshold at ${thresholds.warning} ${getUnit()}.`}
        {thresholds?.critical && ` Critical threshold at ${thresholds.critical} ${getUnit()}.`}
      </p>
    </div>
  );
};
