import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { apiService } from '../../services/api';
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

export const SolarEnergyPanel: React.FC = () => {
  const [overview, setOverview] = useState<SolarOverview | null>(null);
  const [history, setHistory] = useState<SolarHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<'7' | '14' | '30'>('7');

  useEffect(() => {
    loadData();
  }, [timeRange]);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [overviewRes, historyRes] = await Promise.all([
        apiService.get<{ success: boolean; data: SolarOverview }>('/solar/overview'),
        apiService.get<{ success: boolean; data: SolarHistoryItem[] }>(`/solar/history?days=${timeRange}`)
      ]);

      if (overviewRes.success) setOverview(overviewRes.data);
      if (historyRes.success) setHistory(historyRes.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load solar data');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-barqata-green"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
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
            <div className="h-[200px] sm:h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {distributionData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => [`${value.toFixed(2)} kWh`]} />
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
