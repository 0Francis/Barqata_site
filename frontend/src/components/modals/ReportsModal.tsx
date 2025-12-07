import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { reportService, UserProfileReport } from '../../services/reports';
import { Sensor, SensorReport } from '../../types';

interface ReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sensors: Sensor[];
}

type TabType = 'sensors' | 'profile' | 'export';

export const ReportsModal: React.FC<ReportsModalProps> = ({
  isOpen,
  onClose,
  sensors
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('sensors');
  const [report, setReport] = useState<SensorReport | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfileReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [days, setDays] = useState(30);

  useEffect(() => {
    if (isOpen) {
      if (activeTab === 'sensors') {
        loadReport();
      } else if (activeTab === 'profile') {
        loadUserProfile();
      }
      // No auto-load for 'export' tab
    }
  }, [isOpen, days, activeTab]);

  const loadReport = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await reportService.getSensorReport(days);
      setReport(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load report');
    } finally {
      setIsLoading(false);
    }
  };

  const loadUserProfile = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await reportService.getSampleUserProfile();
      setUserProfile(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load user profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportCSV = async () => {
    setIsExporting(true);
    try {
      const blob = await reportService.exportCSV(days);
      reportService.downloadCSV(blob, `sensor-report-${new Date().toISOString().split('T')[0]}.csv`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export CSV');
    } finally {
      setIsExporting(false);
    }
  };

  const formatNumber = (num: number | null) => {
    if (num === null) return 'N/A';
    return num.toFixed(1);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reports" size="xl">
      <div className="space-y-6">
        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('sensors')}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${
              activeTab === 'sensors'
                ? 'border-barqata-green text-barqata-green'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            📊 Sensor Data
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${
              activeTab === 'profile'
                ? 'border-barqata-green text-barqata-green'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            👤 User Profile
          </button>
          <button
            onClick={() => setActiveTab('export')}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${
              activeTab === 'export'
                ? 'border-barqata-green text-barqata-green'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            📥 Export
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-barqata-green"></div>
          </div>
        ) : activeTab === 'profile' && userProfile ? (
          /* User Profile Tab */
          <div className="space-y-6">
            {/* User Info Card */}
            <div className="bg-gradient-to-r from-barqata-green to-green-600 text-white p-4 sm:p-6 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                  👨‍🌾
                </div>
                <div>
                  <h3 className="text-xl font-bold">{userProfile.user.name}</h3>
                  <p className="text-green-100">{userProfile.user.email}</p>
                  <p className="text-green-100 text-sm">{userProfile.user.farmName} • {userProfile.user.location}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold">{userProfile.sensors.total}</p>
                  <p className="text-xs text-green-100">Sensors</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{userProfile.sensors.active}</p>
                  <p className="text-xs text-green-100">Active</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{userProfile.usage.totalReadings}</p>
                  <p className="text-xs text-green-100">Readings</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{userProfile.usage.avgReadingsPerDay}</p>
                  <p className="text-xs text-green-100">Avg/Day</p>
                </div>
              </div>
            </div>

            {/* Cold Storage Status */}
            <div className={`p-4 rounded-lg border ${userProfile.coldStorage ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'}`}>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                ❄️ Cold Storage
                {userProfile.coldStorage?.hasActiveBooking && (
                  <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full">Active</span>
                )}
              </h4>
              {userProfile.coldStorage ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{userProfile.coldStorage.totalBookings}</p>
                    <p className="text-xs text-gray-600">Total Bookings</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{userProfile.coldStorage.activeBookings}</p>
                    <p className="text-xs text-gray-600">Active</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{userProfile.coldStorage.totalQuantityStored} kg</p>
                    <p className="text-xs text-gray-600">Total Stored</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">KES {userProfile.coldStorage.totalCharges.toLocaleString()}</p>
                    <p className="text-xs text-gray-600">Total Charges</p>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No cold storage bookings yet</p>
              )}
            </div>

            {/* Sensor Report Summary */}
            {userProfile.sensorReport && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-3">📊 30-Day Sensor Summary</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white p-3 rounded-lg text-center">
                    <p className="text-lg font-bold text-orange-600">{formatNumber(userProfile.sensorReport.summary.avgTemperature)}°C</p>
                    <p className="text-xs text-gray-500">Avg Temp</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg text-center">
                    <p className="text-lg font-bold text-cyan-600">{formatNumber(userProfile.sensorReport.summary.avgHumidity)}%</p>
                    <p className="text-xs text-gray-500">Avg Humidity</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg text-center">
                    <p className="text-lg font-bold text-green-600">{formatNumber(userProfile.sensorReport.summary.avgSoilMoisture)}%</p>
                    <p className="text-xs text-gray-500">Avg Soil</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg text-center">
                    <p className="text-lg font-bold text-red-600">{userProfile.sensorReport.alerts.highTempCount}</p>
                    <p className="text-xs text-gray-500">High Temp Alerts</p>
                  </div>
                </div>
              </div>
            )}

            {/* Member Since */}
            <p className="text-center text-sm text-gray-500">
              Member since {new Date(userProfile.user.createdAt).toLocaleDateString()}
            </p>
          </div>
        ) : activeTab === 'export' ? (
          /* Export Tab */
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Export Your Data</h3>
              <p className="text-sm text-gray-500">Download reports in CSV format</p>
            </div>

            {/* Export Options */}
            <div className="grid gap-4">
              {/* Sensor Data Export */}
              <div className="border border-gray-200 rounded-lg p-4 hover:border-barqata-green transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-xl">
                      📊
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">Sensor Data Report</h4>
                      <p className="text-sm text-gray-500">Temperature, humidity, soil moisture readings</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={days}
                      onChange={e => setDays(parseInt(e.target.value))}
                      className="px-2 py-1 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
                    >
                      <option value={7}>7 days</option>
                      <option value={14}>14 days</option>
                      <option value={30}>30 days</option>
                      <option value={60}>60 days</option>
                      <option value={90}>90 days</option>
                    </select>
                    <Button 
                      variant="primary" 
                      size="sm" 
                      onClick={handleExportCSV}
                      isLoading={isExporting}
                    >
                      Download
                    </Button>
                  </div>
                </div>
              </div>

              {/* User Profile Export */}
              <div className="border border-gray-200 rounded-lg p-4 hover:border-barqata-green transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-xl">
                      👤
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">User Profile Summary</h4>
                      <p className="text-sm text-gray-500">Account info, sensor stats, usage summary</p>
                    </div>
                  </div>
                  <Button 
                    variant="primary" 
                    size="sm"
                    onClick={async () => {
                      if (!userProfile) {
                        await loadUserProfile();
                      }
                      if (userProfile) {
                        const profileData = [
                          ['User Profile Report'],
                          ['Generated', new Date().toISOString()],
                          [''],
                          ['User Information'],
                          ['Name', userProfile.user.name],
                          ['Email', userProfile.user.email],
                          ['Farm Name', userProfile.user.farmName],
                          ['Location', userProfile.user.location || 'N/A'],
                          ['Member Since', new Date(userProfile.user.createdAt).toLocaleDateString()],
                          [''],
                          ['Sensor Statistics'],
                          ['Total Sensors', userProfile.sensors.total],
                          ['Active Sensors', userProfile.sensors.active],
                          ['Offline Sensors', userProfile.sensors.offline],
                          [''],
                          ['Usage Statistics'],
                          ['Total Readings', userProfile.usage.totalReadings],
                          ['Avg Readings/Day', userProfile.usage.avgReadingsPerDay],
                          [''],
                          ['Cold Storage'],
                          ['Total Bookings', userProfile.coldStorage?.totalBookings || 0],
                          ['Active Bookings', userProfile.coldStorage?.activeBookings || 0],
                          ['Total Quantity Stored (kg)', userProfile.coldStorage?.totalQuantityStored || 0],
                          ['Total Charges (KES)', userProfile.coldStorage?.totalCharges || 0],
                        ];
                        const csv = profileData.map(row => row.join(',')).join('\n');
                        const blob = new Blob([csv], { type: 'text/csv' });
                        reportService.downloadCSV(blob, `user-profile-${new Date().toISOString().split('T')[0]}.csv`);
                      }
                    }}
                  >
                    Download
                  </Button>
                </div>
              </div>

              {/* Cold Storage Export */}
              <div className="border border-gray-200 rounded-lg p-4 hover:border-barqata-green transition-colors opacity-60">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center text-xl">
                      ❄️
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">Cold Storage Report</h4>
                      <p className="text-sm text-gray-500">Booking history, charges, temperature logs</p>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    disabled
                  >
                    Coming Soon
                  </Button>
                </div>
              </div>
            </div>

            {/* Info Note */}
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <p className="text-sm text-gray-600">
                📁 All exports are downloaded as CSV files compatible with Excel, Google Sheets, and other spreadsheet applications.
              </p>
            </div>
          </div>
        ) : activeTab === 'sensors' && report ? (
          <>
            {/* Period Selector */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Period:</label>
                <select
                  value={days}
                  onChange={e => setDays(parseInt(e.target.value))}
                  className="px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
                >
                  <option value={7}>Last 7 days</option>
                  <option value={14}>Last 14 days</option>
                  <option value={30}>Last 30 days</option>
                  <option value={60}>Last 60 days</option>
                  <option value={90}>Last 90 days</option>
                </select>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleExportCSV}
                isLoading={isExporting}
              >
                📥 Export CSV
              </Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-blue-50 p-3 sm:p-4 rounded-lg">
                <p className="text-xs sm:text-sm text-blue-600">Total Readings</p>
                <p className="text-lg sm:text-2xl font-bold text-blue-800">{report.summary.totalReadings}</p>
              </div>
              <div className="bg-orange-50 p-3 sm:p-4 rounded-lg">
                <p className="text-xs sm:text-sm text-orange-600">Avg Temp</p>
                <p className="text-lg sm:text-2xl font-bold text-orange-800">{formatNumber(report.summary.avgTemperature)}°C</p>
              </div>
              <div className="bg-cyan-50 p-3 sm:p-4 rounded-lg">
                <p className="text-xs sm:text-sm text-cyan-600">Avg Humidity</p>
                <p className="text-lg sm:text-2xl font-bold text-cyan-800">{formatNumber(report.summary.avgHumidity)}%</p>
              </div>
              <div className="bg-green-50 p-3 sm:p-4 rounded-lg">
                <p className="text-xs sm:text-sm text-green-600">Soil Moisture</p>
                <p className="text-lg sm:text-2xl font-bold text-green-800">{formatNumber(report.summary.avgSoilMoisture)}%</p>
              </div>
            </div>

            {/* Alerts Summary */}
            <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
              <h4 className="font-semibold mb-2 sm:mb-3 text-sm sm:text-base">Alert Summary</h4>
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                <div className="text-center">
                  <p className="text-xl sm:text-3xl font-bold text-red-600">{report.alerts.highTempCount}</p>
                  <p className="text-xs sm:text-sm text-gray-600">High Temp</p>
                </div>
                <div className="text-center">
                  <p className="text-xl sm:text-3xl font-bold text-yellow-600">{report.alerts.lowBatteryCount}</p>
                  <p className="text-xs sm:text-sm text-gray-600">Low Battery</p>
                </div>
                <div className="text-center">
                  <p className="text-xl sm:text-3xl font-bold text-gray-600">{report.alerts.offlineEvents}</p>
                  <p className="text-xs sm:text-sm text-gray-600">Offline</p>
                </div>
              </div>
            </div>

            {/* Daily Averages Table */}
            {report.dailyAverages.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2 sm:mb-3 text-sm sm:text-base">Daily Averages</h4>
                <div className="overflow-x-auto -mx-2 sm:mx-0">
                  <table className="w-full text-xs sm:text-sm min-w-[300px]">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-2 sm:px-4 py-2 text-left">Date</th>
                        <th className="px-2 sm:px-4 py-2 text-right">Temp</th>
                        <th className="px-2 sm:px-4 py-2 text-right">Humid</th>
                        <th className="px-2 sm:px-4 py-2 text-right">Soil</th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.dailyAverages.slice(0, 10).map((day, i) => (
                        <tr key={day.date} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-2 sm:px-4 py-2">{new Date(day.date).toLocaleDateString()}</td>
                          <td className="px-2 sm:px-4 py-2 text-right">{formatNumber(day.temperature)}°C</td>
                          <td className="px-2 sm:px-4 py-2 text-right">{formatNumber(day.humidity)}%</td>
                          <td className="px-2 sm:px-4 py-2 text-right">{formatNumber(day.soilMoisture)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {report.dailyAverages.length > 10 && (
                  <p className="text-sm text-gray-500 mt-2 text-center">
                    Showing 10 of {report.dailyAverages.length} days. Export CSV for full data.
                  </p>
                )}
              </div>
            )}

            {/* Sensor Overview */}
            {sensors && sensors.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2 sm:mb-3 text-sm sm:text-base">Active Sensors ({sensors.length})</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {sensors.map(sensor => (
                    <div 
                      key={sensor.id}
                      className={`p-2 sm:p-3 rounded-lg border ${
                        sensor.status === 'ACTIVE' 
                          ? 'border-green-200 bg-green-50' 
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <p className="font-medium text-xs sm:text-sm truncate">{sensor.name}</p>
                      <p className="text-xs text-gray-500 truncate">{sensor.type.replace('_', ' ')}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12 text-gray-500">
            No report data available
          </div>
        )}
      </div>
    </Modal>
  );
};
