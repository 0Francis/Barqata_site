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
  const [chartHeight, setChartHeight] = React.useState(300);

  React.useEffect(() => {
    const updateHeight = () => {
      setChartHeight(window.innerWidth < 640 ? 200 : 300);
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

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
      <div 
        className="bg-white rounded-lg shadow-md p-4 sm:p-6"
        role="region"
        aria-label={title ? `${title} chart - no data` : 'Sensor chart - no data'}
      >
        {title && <h3 className="text-sm sm:text-lg font-semibold mb-4">{title}</h3>}
        <div className="flex items-center justify-center h-48 sm:h-64 text-gray-500 text-sm">
          <span role="status">No data available</span>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="bg-white rounded-lg shadow-md p-4 sm:p-6"
      role="region"
      aria-label={title ? `${title} chart` : 'Sensor data chart'}
    >
      {title && (
        <h3 className="text-sm sm:text-lg font-semibold mb-3 sm:mb-4">{title}</h3>
      )}
      <div className="-mx-2 sm:mx-0">
        <ResponsiveContainer width="100%" height={chartHeight}>
          <LineChart 
            data={data}
            margin={{ top: 5, right: 5, left: -15, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="timestamp" 
              tick={{ fontSize: 10 }}
              interval="preserveStartEnd"
              stroke="#9ca3af"
              tickLine={false}
            />
            <YAxis 
              tick={{ fontSize: 10 }}
              stroke="#9ca3af"
              tickLine={false}
              axisLine={false}
              width={35}
            />
            <Tooltip 
              formatter={(value: number) => [`${value} ${getUnit()}`, getLabel()]}
              labelFormatter={(label, payload) => {
                if (payload && payload[0]) {
                  return payload[0].payload.fullDate;
                }
                return label;
              }}
              contentStyle={{ fontSize: 12, borderRadius: 8 }}
            />
            <Legend 
              wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
              iconSize={10}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke={color}
              strokeWidth={2}
              dot={false}
              name={getLabel()}
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      {/* Screen reader summary */}
      <p className="sr-only">
        {getLabel()} chart showing {readings.length} data points. 
        Latest value: {data[data.length - 1]?.value} {getUnit()}
      </p>
    </div>
  );
};