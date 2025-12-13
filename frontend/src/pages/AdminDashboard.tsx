import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { apiService } from '../services/api';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { AnalyticsChart } from '../components/charts/AnalyticsChart';
import { NotificationsSidebar } from '../components/admin/NotificationsSidebar';
import { SolarEnergyPanel } from '../components/admin/SolarEnergyPanel';
import { AnalyticsData, Farmer, Sensor } from '../types';

export const AdminDashboard: React.FC = () => {
  const { user: authUser } = useAuth();
  const adminName = authUser?.name || 'Admin';
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [recentFarmers, setRecentFarmers] = useState<Farmer[]>([]);
  const [sensorStatus, setSensorStatus] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setIsLoading(true);
        const [analyticsRes, farmersRes, sensorsRes] = await Promise.all([
          apiService.get<{ success: boolean; data: AnalyticsData }>('/admin/analytics'),
          apiService.get<{ success: boolean; data: Farmer[] }>('/farmers?page=1&limit=5'),
          apiService.get<{ success: boolean; data: Sensor[] }>('/sensors')
        ]);

        setAnalytics(analyticsRes.data);
        setRecentFarmers(farmersRes.data || []);
        
        // Calculate sensor status distribution
        const statusCount = sensorsRes.data?.reduce((acc: any, sensor: Sensor) => {
          acc[sensor.status] = (acc[sensor.status] || 0) + 1;
          return acc;
        }, {}) || {};

        const statusData = Object.entries(statusCount).map(([status, count]) => ({
          name: status,
          value: count
        }));

        setSensorStatus(statusData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg m-4">
        Error loading dashboard: {error}
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      <div className="fade-in flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-barqata-carbon-dark mb-1 sm:mb-2">
            Admin Dashboard
          </h1>
          <p className="text-sm sm:text-base text-gray-600">Welcome back, {adminName}. Here's your system overview.</p>
        </div>
        <button
          onClick={() => setShowNotifications(true)}
          className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-barqata-green text-white rounded-lg hover:bg-barqata-green/90 active:bg-barqata-green/80 transition-colors shadow-md self-start sm:self-auto"
        >
          <span className="text-lg sm:text-xl">📬</span>
          <span className="text-sm sm:text-base font-medium">Messages</span>
        </button>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <Card className="slide-up">
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center">
              <div className="bg-barqata-lime-accent p-2 sm:p-3 rounded-lg mr-2 sm:mr-4">
                <span className="text-lg sm:text-2xl">👨‍🌾</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-gray-600">Farmers</p>
                <p className="text-lg sm:text-2xl font-bold text-barqata-carbon-dark">
                  {analytics?.totalFarmers || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="slide-up">
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center">
              <div className="bg-barqata-lime-accent p-2 sm:p-3 rounded-lg mr-2 sm:mr-4">
                <span className="text-lg sm:text-2xl">📡</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-gray-600">Sensors</p>
                <p className="text-lg sm:text-2xl font-bold text-barqata-carbon-dark">
                  {analytics?.totalSensors || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="slide-up">
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center">
              <div className="bg-barqata-lime-accent p-2 sm:p-3 rounded-lg mr-2 sm:mr-4">
                <span className="text-lg sm:text-2xl">✅</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-gray-600">Active</p>
                <p className="text-lg sm:text-2xl font-bold text-barqata-carbon-dark">
                  {analytics?.activeSensors || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="slide-up">
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center">
              <div className="bg-barqata-lime-accent p-2 sm:p-3 rounded-lg mr-2 sm:mr-4">
                <span className="text-lg sm:text-2xl">💰</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-gray-600">Revenue</p>
                <p className="text-base sm:text-2xl font-bold text-barqata-carbon-dark truncate">
                  KSh {analytics?.totalRevenue?.toLocaleString() || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6">
        <AnalyticsChart
          type="pie"
          data={sensorStatus}
          dataKey="value"
          nameKey="name"
          title="Sensor Status Distribution"
        />

        <Card className="slide-up">
          <CardHeader>
            <h3 className="text-base sm:text-lg font-semibold">Recent Activity</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium">Sensor Readings Today</p>
                  <p className="text-sm text-gray-600">{analytics?.sensorReadingsToday || 0} readings collected</p>
                </div>
                <span className="text-2xl">📊</span>
              </div>

              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium">Pending Payments</p>
                  <p className="text-sm text-gray-600">{analytics?.pendingPayments || 0} payments awaiting clearance</p>
                </div>
                <span className="text-2xl">💳</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Farmers Table */}
      <Card className="slide-up">
        <CardHeader>
          <h3 className="text-base sm:text-lg font-semibold">Recent Farmers</h3>
        </CardHeader>
        <CardContent className="p-0 sm:p-6">
          {recentFarmers.length > 0 ? (
            <>
              {/* Mobile Card View */}
              <div className="sm:hidden divide-y divide-gray-200">
                {recentFarmers.map((farmer) => (
                  <div key={farmer.id} className="p-3 hover:bg-gray-50">
                    <div className="flex justify-between items-start mb-1">
                      <p className="font-medium text-sm">{farmer.name}</p>
                      <span className="text-xs text-gray-500">{farmer.farmSize} acres</span>
                    </div>
                    <p className="text-xs text-gray-500 truncate">{farmer.email}</p>
                    <p className="text-xs text-gray-600 mt-1">{farmer.farmName}</p>
                  </div>
                ))}
              </div>
              {/* Desktop Table View */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead>
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Farmer
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Farm
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                        Location
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Size
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {recentFarmers.map((farmer) => (
                      <tr key={farmer.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div>
                            <p className="font-medium text-sm">{farmer.name}</p>
                            <p className="text-xs text-gray-500 truncate max-w-[150px]">{farmer.email}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm">
                          {farmer.farmName}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm hidden md:table-cell">
                          {farmer.location || 'Not specified'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm">
                          {farmer.farmSize} acres
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <p className="text-gray-500 text-center py-8 text-sm">No farmers found</p>
          )}
        </CardContent>
      </Card>

      {/* Solar Energy Monitoring Section */}
      <SolarEnergyPanel />

      {/* Notifications Sidebar */}
      <NotificationsSidebar
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
    </div>
  );
};