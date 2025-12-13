import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { apiService } from '../../services/api';
import { useData } from '../../providers/DataProvider';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

interface SolarOverview {
  today: {
    totalGenerated: number;
    irrigationUsage: number;
    coldStorageUsage: number;
    farmerDistribution: number;
    utilizationPercent: number;
  };
  weekly: {
    totalGenerated: number;
    irrigationUsage: number;
    coldStorageUsage: number;
    farmerDistribution: number;
    avgUtilization: number;
  };
  kpis: {
    peakGeneration: number;
    avgDailyGeneration: number;
    totalMonthlyGeneration: number;
    currentEfficiency: number;
  };
}

interface SolarHistoryItem {
  timestamp: string;
  totalGenerated: number;
  irrigationUsage: number;
  coldStorageUsage: number;
  farmerDistribution: number;
  utilizationPercent: number;
}

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#94a3b8'];

// Custom hook for responsive dimensions
const useResponsive = () => {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  return { isMobile };
};

// Generate deterministic demo data
function generateDemoSolarData(days: number): { overview: SolarOverview; history: SolarHistoryItem[] } {
  const todayGenerated = 185.5;
  const irrigationUsage = 45.2;
  const coldStorageUsage = 68.8;
  const farmerDistribution = 42.5;
  
  const overview: SolarOverview = {
    today: {
      totalGenerated: todayGenerated,
      irrigationUsage,
      coldStorageUsage,
      farmerDistribution,
      utilizationPercent: ((irrigationUsage + coldStorageUsage + farmerDistribution) / todayGenerated) * 100
    },
    weekly: {
      totalGenerated: todayGenerated * 7 * 0.92,
      irrigationUsage: irrigationUsage * 7 * 0.95,
      coldStorageUsage: coldStorageUsage * 7 * 0.98,
      farmerDistribution: farmerDistribution * 7 * 0.9,
      avgUtilization: 84.5
    },
    kpis: {
      peakGeneration: 215.8,
      avgDailyGeneration: 178.3,
      totalMonthlyGeneration: 5350.5,
      currentEfficiency: 87.2
    }
  };

  const history: SolarHistoryItem[] = Array.from({ length: days }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - 1 - i));
    const variation = 0.85 + Math.sin(i * 0.5) * 0.15;
    const generated = todayGenerated * variation;
    return {
      timestamp: date.toISOString(),
      totalGenerated: Number(generated.toFixed(2)),
      irrigationUsage: Number((irrigationUsage * variation).toFixed(2)),
      coldStorageUsage: Number((coldStorageUsage * variation * 1.02).toFixed(2)),
      farmerDistribution: Number((farmerDistribution * variation * 0.95).toFixed(2)),
      utilizationPercent: Number((82 + Math.sin(i) * 8).toFixed(1))
    };
  });

  return { overview, history };
}

export const SolarEnergyPanel: React.FC = () => {
  const { isDemo } = useData();
  const { isMobile } = useResponsive();
  const [overview, setOverview] = useState<SolarOverview | null>(null);
  const [history, setHistory] = useState<SolarHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<'7' | '14' | '30'>('7');

  useEffect(() => {
    loadData();
  }, [timeRange, isDemo]);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      if (isDemo) {
        // Use demo data
        const demoData = generateDemoSolarData(parseInt(timeRange));
        setOverview(demoData.overview);
        setHistory(demoData.history);
      } else {
        // Use real API
        const [overviewRes, historyRes] = await Promise.all([
          apiService.get<{ success: boolean; data: SolarOverview }>('/solar/overview'),
          apiService.get<{ success: boolean; data: SolarHistoryItem[] }>(`/solar/history?days=${timeRange}`)
        ]);

        if (overviewRes.success) setOverview(overviewRes.data);
        if (historyRes.success) setHistory(historyRes.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load solar data');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div 
        className="flex items-center justify-center py-8 sm:py-12"
        role="status"
        aria-label="Loading solar energy data"
      >
        <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-barqata-green" aria-hidden="true"></div>
        <span className="sr-only">Loading solar energy data...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div 
        className="bg-red-50 border border-red-200 text-red-600 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg text-sm"
        role="alert"
      >
        {error}
      </div>
    );
  }

  const distributionData = overview ? [
    { name: 'Irrigation', value: overview.today.irrigationUsage },
    { name: 'Cold Storage', value: overview.today.coldStorageUsage },
    { name: 'Farmers', value: overview.today.farmerDistribution },
    { name: 'Reserve', value: Math.max(0, overview.today.totalGenerated - overview.today.irrigationUsage - overview.today.coldStorageUsage - overview.today.farmerDistribution) }
  ] : [];

  const chartData = history.map(item => ({
    date: new Date(item.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    generated: item.totalGenerated,
    used: item.irrigationUsage + item.coldStorageUsage + item.farmerDistribution,
    efficiency: item.utilizationPercent
  }));

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-barqata-carbon-dark flex items-center gap-2">
            <span>☀️</span> Solar Energy Monitoring
          </h2>
          <p className="text-sm text-gray-600">Track solar generation and distribution</p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value as '7' | '14' | '30')}
          className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green self-start sm:self-auto"
        >
          <option value="7">Last 7 days</option>
          <option value="14">Last 14 days</option>
          <option value="30">Last 30 days</option>
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <span className="text-lg sm:text-xl">⚡</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500">Today's Generation</p>
                <p className="text-base sm:text-xl font-bold text-barqata-carbon-dark truncate">
                  {overview?.today.totalGenerated.toFixed(2)} kWh
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <span className="text-lg sm:text-xl">📊</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500">Efficiency</p>
                <p className="text-base sm:text-xl font-bold text-green-600 truncate">
                  {overview?.kpis.currentEfficiency.toFixed(1)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <span className="text-lg sm:text-xl">📈</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500">Weekly Total</p>
                <p className="text-base sm:text-xl font-bold text-barqata-carbon-dark truncate">
                  {overview?.weekly.totalGenerated.toFixed(2)} kWh
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <span className="text-lg sm:text-xl">🔝</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500">Peak Generation</p>
                <p className="text-base sm:text-xl font-bold text-barqata-carbon-dark truncate">
                  {overview?.kpis.peakGeneration.toFixed(2)} kWh
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Generation Trend */}
        <Card>
          <CardHeader>
            <h3 className="text-sm sm:text-base font-semibold">Generation Trend</h3>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] sm:h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip 
                    formatter={(value: number) => [`${value.toFixed(2)} kWh`]}
                    contentStyle={{ fontSize: 12 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="generated" 
                    stroke="#f59e0b" 
                    strokeWidth={2}
                    name="Generated"
                    dot={false}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="used" 
                    stroke="#22c55e" 
                    strokeWidth={2}
                    name="Used"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Distribution Pie */}
        <Card>
          <CardHeader>
            <h3 className="text-sm sm:text-base font-semibold">Today's Distribution</h3>
          </CardHeader>
          <CardContent>
            <div 
              className="h-[180px] sm:h-[250px]"
              role="img"
              aria-label={`Energy distribution: ${distributionData.map(d => `${d.name} ${d.value.toFixed(1)} kWh`).join(', ')}`}
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={isMobile ? 30 : 40}
                    outerRadius={isMobile ? 50 : 70}
                    paddingAngle={2}
                    dataKey="value"
                    label={isMobile ? false : ({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {distributionData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => [`${value.toFixed(2)} kWh`]} 
                    contentStyle={{ fontSize: 12, borderRadius: 6 }}
                  />
                  <Legend 
                    wrapperStyle={{ fontSize: isMobile ? 10 : 12, paddingTop: 8 }}
                    iconSize={isMobile ? 8 : 10}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Distribution Breakdown */}
      <Card>
        <CardHeader>
          <h3 className="text-sm sm:text-base font-semibold">Distribution Breakdown</h3>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <div>
                <p className="text-xs text-gray-500">Irrigation Systems</p>
                <p className="font-semibold">{overview?.today.irrigationUsage.toFixed(2)} kWh</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <div>
                <p className="text-xs text-gray-500">Cold Storage</p>
                <p className="font-semibold">{overview?.today.coldStorageUsage.toFixed(2)} kWh</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <div>
                <p className="text-xs text-gray-500">Farmer Distribution</p>
                <p className="font-semibold">{overview?.today.farmerDistribution.toFixed(2)} kWh</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
