import React from 'react';
import { 
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

interface AnalyticsChartProps {
  type: 'bar' | 'pie' | 'line' | 'area';
  data: any[];
  dataKey: string;
  nameKey?: string;
  title?: string;
  subtitle?: string;
  colors?: string[];
  height?: number;
  showLegend?: boolean;
  unit?: string;
  valueFormatter?: (value: number) => string;
}

const STATUS_COLORS: Record<string, string> = {
  ACTIVE: '#22c55e',
  INACTIVE: '#94a3b8',
  MAINTENANCE: '#f59e0b',
  OFFLINE: '#ef4444',
  WARNING: '#f59e0b',
  OPERATIONAL: '#22c55e',
  ALERT: '#ef4444'
};

const DEFAULT_COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export const AnalyticsChart: React.FC<AnalyticsChartProps> = ({
  type,
  data,
  dataKey,
  nameKey = 'name',
  title,
  subtitle,
  colors,
  height = 280,
  showLegend = true,
  unit = '',
  valueFormatter
}) => {
  const [responsiveHeight, setResponsiveHeight] = React.useState(height);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const updateDimensions = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      setResponsiveHeight(mobile ? Math.min(height, 220) : height);
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [height]);

  // Use status-based colors if data has status names
  const chartColors = colors || data.map((item, index) => 
    STATUS_COLORS[item[nameKey]] || DEFAULT_COLORS[index % DEFAULT_COLORS.length]
  );

  const formatValue = valueFormatter || ((value: number) => `${value}${unit}`);

  if (data.length === 0) {
    return (
      <div 
        className="bg-white rounded-lg shadow-md p-4 sm:p-6"
        role="region"
        aria-label={title ? `${title} - no data` : 'Analytics chart - no data'}
      >
        {title && <h3 className="text-sm sm:text-lg font-semibold mb-1">{title}</h3>}
        {subtitle && <p className="text-xs text-gray-500 mb-4">{subtitle}</p>}
        <div className="flex items-center justify-center h-36 sm:h-48 text-gray-400 text-sm">
          <span role="status">No data available</span>
        </div>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-gray-200 shadow-lg rounded-lg p-3">
          <p className="font-medium text-sm text-gray-800">{label || payload[0].name}</p>
          <p className="text-sm" style={{ color: payload[0].color || chartColors[0] }}>
            {formatValue(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return (
          <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey={nameKey} 
              tick={{ fontSize: 11 }} 
              stroke="#9ca3af"
              tickLine={false}
            />
            <YAxis 
              tick={{ fontSize: 11 }} 
              stroke="#9ca3af"
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            {showLegend && <Legend wrapperStyle={{ fontSize: 12 }} />}
            <Bar 
              dataKey={dataKey} 
              fill={chartColors[0]} 
              radius={[4, 4, 0, 0]}
              maxBarSize={50}
            />
          </BarChart>
        );

      case 'line':
        return (
          <LineChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey={nameKey} 
              tick={{ fontSize: 11 }} 
              stroke="#9ca3af"
              tickLine={false}
            />
            <YAxis 
              tick={{ fontSize: 11 }} 
              stroke="#9ca3af"
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            {showLegend && <Legend wrapperStyle={{ fontSize: 12 }} />}
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={chartColors[0]} 
              strokeWidth={2}
              dot={{ fill: chartColors[0], strokeWidth: 0, r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        );

      case 'area':
        return (
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartColors[0]} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={chartColors[0]} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey={nameKey} 
              tick={{ fontSize: 11 }} 
              stroke="#9ca3af"
              tickLine={false}
            />
            <YAxis 
              tick={{ fontSize: 11 }} 
              stroke="#9ca3af"
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            {showLegend && <Legend wrapperStyle={{ fontSize: 12 }} />}
            <Area 
              type="monotone" 
              dataKey={dataKey} 
              stroke={chartColors[0]} 
              strokeWidth={2}
              fill="url(#colorGradient)"
            />
          </AreaChart>
        );

      case 'pie':
      default:
        const total = data.reduce((sum, item) => sum + (item[dataKey] || 0), 0);
        // Responsive pie chart dimensions
        const innerRadius = isMobile ? 35 : 50;
        const outerRadius = isMobile ? 55 : 80;
        return (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
              paddingAngle={2}
              dataKey={dataKey}
              label={isMobile ? false : ({ name, percent }) => 
                percent > 0.05 ? `${name} (${(percent * 100).toFixed(0)}%)` : ''
              }
              labelLine={false}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={chartColors[index % chartColors.length]}
                  stroke="white"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number) => [formatValue(value), '']}
              contentStyle={{ fontSize: 12, borderRadius: 6 }}
            />
            {showLegend && (
              <Legend 
                wrapperStyle={{ fontSize: isMobile ? 10 : 12, paddingTop: 8 }}
                iconSize={isMobile ? 8 : 10}
                layout={isMobile ? 'horizontal' : 'horizontal'}
                align="center"
                formatter={(value, entry: any) => (
                  <span className="text-gray-700 text-xs sm:text-sm">
                    {value} ({entry.payload[dataKey]})
                  </span>
                )}
              />
            )}
          </PieChart>
        );
    }
  };

  const getSummary = () => {
    if (type === 'pie') {
      return data.map(item => `${item[nameKey]}: ${formatValue(item[dataKey])}`).join(', ');
    }
    return `${data.length} data points`;
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-md p-4 sm:p-6"
      role="region"
      aria-label={title || 'Analytics chart'}
    >
      <div className="mb-3 sm:mb-4">
        {title && <h3 className="text-sm sm:text-lg font-semibold text-gray-800">{title}</h3>}
        {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className="-mx-2 sm:mx-0">
        <ResponsiveContainer width="100%" height={responsiveHeight}>
          {renderChart()}
        </ResponsiveContainer>
      </div>
      {/* Screen reader summary */}
      <p className="sr-only">
        {type === 'pie' ? 'Pie' : type === 'bar' ? 'Bar' : 'Line'} chart showing {getSummary()}
      </p>
    </div>
  );
};