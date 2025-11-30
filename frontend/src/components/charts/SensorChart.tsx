import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SensorReading } from '../../types';

interface SensorChartProps {
  readings: SensorReading[];
  dataKey: 'temperature' | 'humidity' | 'soilMoisture' | 'pH' | 'batteryLevel';
  color?: string;
  title?: string;
}

export const SensorChart: React.FC<SensorChartProps> = ({ 
  readings, 
  dataKey, 
  color = '#4CAF50',
  title 
}) => {
  const formatData = (readings: SensorReading[]) => {
    return readings.map(reading => ({
      timestamp: new Date(reading.timestamp).toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      value: reading[dataKey] || 0,
      fullDate: new Date(reading.timestamp).toLocaleString()
    }));
  };

  const data = formatData(readings);

  const getUnit = () => {
    switch (dataKey) {
      case 'temperature': return '°C';
      case 'humidity': return '%';
      case 'soilMoisture': return '%';
      case 'pH': return 'pH';
      case 'batteryLevel': return '%';
      default: return '';
    }
  };

  const getLabel = () => {
    switch (dataKey) {
      case 'temperature': return 'Temperature';
      case 'humidity': return 'Humidity';
      case 'soilMoisture': return 'Soil Moisture';
      case 'pH': return 'pH Level';
      case 'batteryLevel': return 'Battery Level';
      default: return 'Value';
    }
  };

  if (readings.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
        <div className="flex items-center justify-center h-64 text-gray-500">
          No data available
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="timestamp" 
            tick={{ fontSize: 12 }}
            interval="preserveStartEnd"
          />
          <YAxis 
            tick={{ fontSize: 12 }}
            label={{ 
              value: getUnit(), 
              angle: -90, 
              position: 'insideLeft',
              style: { textAnchor: 'middle' }
            }}
          />
          <Tooltip 
            formatter={(value: number) => [`${value} ${getUnit()}`, getLabel()]}
            labelFormatter={(label, payload) => {
              if (payload && payload[0]) {
                return payload[0].payload.fullDate;
              }
              return label;
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={color}
            strokeWidth={2}
            dot={false}
            name={getLabel()}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};