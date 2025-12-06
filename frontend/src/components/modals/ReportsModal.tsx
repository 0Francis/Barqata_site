import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { reportService } from '../../services/reports';
import { Sensor, SensorReport } from '../../types';

interface ReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sensors: Sensor[];
}

export const ReportsModal: React.FC<ReportsModalProps> = ({
  isOpen,
  onClose,
  sensors
}) => {
  const [report, setReport] = useState<SensorReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [days, setDays] = useState(30);

  useEffect(() => {
    if (isOpen) {
      loadReport();
    }
  }, [isOpen, days]);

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
    <Modal isOpen={isOpen} onClose={onClose} title="Sensor Reports" size="xl">
      <div className="space-y-6">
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
            loading={isExporting}
          >
            📥 Export CSV
          </Button>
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
        ) : report ? (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-600">Total Readings</p>
                <p className="text-2xl font-bold text-blue-800">{report.summary.totalReadings}</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <p className="text-sm text-orange-600">Avg Temperature</p>
                <p className="text-2xl font-bold text-orange-800">{formatNumber(report.summary.avgTemperature)}°C</p>
              </div>
              <div className="bg-cyan-50 p-4 rounded-lg">
                <p className="text-sm text-cyan-600">Avg Humidity</p>
                <p className="text-2xl font-bold text-cyan-800">{formatNumber(report.summary.avgHumidity)}%</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-green-600">Avg Soil Moisture</p>
                <p className="text-2xl font-bold text-green-800">{formatNumber(report.summary.avgSoilMoisture)}%</p>
              </div>
            </div>

            {/* Alerts Summary */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-3">Alert Summary</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-red-600">{report.alerts.highTempCount}</p>
                  <p className="text-sm text-gray-600">High Temp Events</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-yellow-600">{report.alerts.lowBatteryCount}</p>
                  <p className="text-sm text-gray-600">Low Battery Alerts</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-600">{report.alerts.offlineEvents}</p>
                  <p className="text-sm text-gray-600">Offline Events</p>
                </div>
              </div>
            </div>

            {/* Daily Averages Table */}
            {report.dailyAverages.length > 0 && (
              <div>
                <h4 className="font-semibold mb-3">Daily Averages</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-2 text-left">Date</th>
                        <th className="px-4 py-2 text-right">Temperature</th>
                        <th className="px-4 py-2 text-right">Humidity</th>
                        <th className="px-4 py-2 text-right">Soil Moisture</th>
                      </tr>
                    </thead>
                    <tbody>
                      {report.dailyAverages.slice(0, 10).map((day, i) => (
                        <tr key={day.date} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-4 py-2">{new Date(day.date).toLocaleDateString()}</td>
                          <td className="px-4 py-2 text-right">{formatNumber(day.temperature)}°C</td>
                          <td className="px-4 py-2 text-right">{formatNumber(day.humidity)}%</td>
                          <td className="px-4 py-2 text-right">{formatNumber(day.soilMoisture)}%</td>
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
            <div>
              <h4 className="font-semibold mb-3">Active Sensors ({sensors.length})</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {sensors.map(sensor => (
                  <div 
                    key={sensor.id}
                    className={`p-3 rounded-lg border ${
                      sensor.status === 'ACTIVE' 
                        ? 'border-green-200 bg-green-50' 
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <p className="font-medium text-sm truncate">{sensor.name}</p>
                    <p className="text-xs text-gray-500">{sensor.type.replace('_', ' ')}</p>
                  </div>
                ))}
              </div>
            </div>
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
