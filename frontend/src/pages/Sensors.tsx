import React, { useState } from 'react';
import { useSensors } from '../hooks/useSensors';
import { useSensorSimulation } from '../hooks/useSensorSimulation';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { SensorChart } from '../components/charts/SensorChart';
import { LiveSensorChart } from '../components/charts/LiveSensorChart';
import { AlertBanner } from '../components/ui/AlertBanner';

export const Sensors: React.FC = () => {
  const { sensors, isLoading, error, refreshSensors } = useSensors();
  const { liveReadings, sensorStatuses, alerts, dismissAlert, clearAlerts, isSimulating } = useSensorSimulation(sensors, 5000, true);
  const [selectedSensor, setSelectedSensor] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<'1d' | '7d' | '30d'>('7d');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'INACTIVE': return 'bg-gray-100 text-gray-800';
      case 'MAINTENANCE': return 'bg-yellow-100 text-yellow-800';
      case 'OFFLINE': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'SOIL_MOISTURE': return '💧';
      case 'TEMPERATURE': return '🌡️';
      case 'HUMIDITY': return '💨';
      case 'PH': return '🧪';
      case 'MULTI_PARAMETER': return '📊';
      default: return '📡';
    }
  };

  const selectedSensorData = selectedSensor 
    ? sensors.find(sensor => sensor.id === selectedSensor)
    : sensors[0];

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
        Error loading sensors: {error}
        <Button onClick={refreshSensors} variant="outline" className="ml-4">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      {/* Alerts */}
      <AlertBanner 
        alerts={alerts} 
        onDismiss={dismissAlert} 
        onClearAll={clearAlerts}
        maxVisible={3}
      />

      <div className="fade-in">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-barqata-carbon-dark mb-1 sm:mb-2">
              Sensor Management
            </h1>
            <p className="text-sm sm:text-base text-gray-600">Monitor and manage all your farm sensors</p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            {isSimulating && (
              <div className="flex items-center gap-2 text-xs sm:text-sm text-green-600 bg-green-50 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Live
              </div>
            )}
            <Button onClick={refreshSensors} className="text-sm sm:text-base px-3 sm:px-4 py-2">
              Refresh
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sensor List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Your Sensors ({sensors.length})</h3>
            </CardHeader>
            <CardContent className="p-0">
              <div className="max-h-96 overflow-y-auto">
                {sensors.map((sensor) => (
                  <div
                    key={sensor.id}
                    className={`p-4 border-b border-gray-200 cursor-pointer transition-colors hover:bg-gray-50 ${
                      selectedSensor === sensor.id ? 'bg-barqata-clean-white' : ''
                    }`}
                    onClick={() => setSelectedSensor(sensor.id)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{getTypeIcon(sensor.type)}</span>
                        <span className="font-medium truncate">{sensor.name}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(sensor.status)}`}>
                        {sensor.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>Type: {sensor.type.replace('_', ' ')}</p>
                      <p>Location: {sensor.location || 'Not set'}</p>
                      <p>Readings: {sensor.readings.length}</p>
                    </div>
                  </div>
                ))}
                {sensors.length === 0 && (
                  <div className="p-8 text-center text-gray-500">
                    No sensors found. Add your first sensor to get started.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sensor Details and Charts */}
        <div className="lg:col-span-3 space-y-6">
          {selectedSensorData ? (
            <>
              <Card className="slide-up">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-xl font-semibold flex items-center gap-2">
                        <span className="text-xl sm:text-2xl flex-shrink-0">{getTypeIcon(selectedSensorData.type)}</span>
                        <span className="truncate">{selectedSensorData.name}</span>
                      </h3>
                      <p className="text-sm text-gray-600 mt-1 truncate">
                        {selectedSensorData.type.replace('_', ' ')} • {selectedSensorData.location || 'No location'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                      <select
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value as any)}
                        className="border border-gray-300 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 text-sm focus:outline-none focus:ring-2 focus:ring-barqata-green"
                        aria-label="Select time range"
                      >
                        <option value="1d">24h</option>
                        <option value="7d">7 Days</option>
                        <option value="30d">30 Days</option>
                      </select>
                      <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap ${getStatusColor(selectedSensorData.status)}`}>
                        {selectedSensorData.status}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Live Reading Display */}
                  {liveReadings.get(selectedSensorData.id) && (
                    <div 
                      className="grid grid-cols-2 xs:grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-6 p-3 sm:p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200"
                      role="region"
                      aria-label="Live sensor readings"
                    >
                      <div className="text-center p-2 sm:p-0">
                        <p className="text-[10px] sm:text-xs text-gray-500">🌡️ Temp</p>
                        <p className="text-base sm:text-xl font-bold text-orange-600 tabular-nums">
                          {liveReadings.get(selectedSensorData.id)?.temperature?.toFixed(1) || 'N/A'}°C
                        </p>
                      </div>
                      <div className="text-center p-2 sm:p-0">
                        <p className="text-[10px] sm:text-xs text-gray-500">💨 Humidity</p>
                        <p className="text-base sm:text-xl font-bold text-blue-600 tabular-nums">
                          {liveReadings.get(selectedSensorData.id)?.humidity?.toFixed(1) || 'N/A'}%
                        </p>
                      </div>
                      <div className="text-center p-2 sm:p-0">
                        <p className="text-[10px] sm:text-xs text-gray-500">💧 Soil</p>
                        <p className="text-base sm:text-xl font-bold text-green-600 tabular-nums">
                          {liveReadings.get(selectedSensorData.id)?.soilMoisture?.toFixed(1) || 'N/A'}%
                        </p>
                      </div>
                      <div className="text-center p-2 sm:p-0">
                        <p className="text-[10px] sm:text-xs text-gray-500">🔋 Battery</p>
                        <p className={`text-base sm:text-xl font-bold tabular-nums ${(liveReadings.get(selectedSensorData.id)?.batteryLevel || 100) < 20 ? 'text-red-600' : 'text-gray-700'}`}>
                          {liveReadings.get(selectedSensorData.id)?.batteryLevel?.toFixed(0) || 'N/A'}%
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Live Charts */}
                  <div className="grid grid-cols-1 gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <LiveSensorChart
                      liveReading={liveReadings.get(selectedSensorData.id)}
                      historicalReadings={selectedSensorData.readings.slice(0, 10)}
                      dataKey="temperature"
                      title="Temperature (Live)"
                      thresholds={{ warning: 35, critical: 40 }}
                    />
                    <LiveSensorChart
                      liveReading={liveReadings.get(selectedSensorData.id)}
                      historicalReadings={selectedSensorData.readings.slice(0, 10)}
                      dataKey="humidity"
                      title="Humidity (Live)"
                      thresholds={{ warning: 90 }}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
                    <div className="bg-gray-50 p-2 sm:p-4 rounded-lg">
                      <p className="text-[10px] sm:text-sm text-gray-600">Installed</p>
                      <p className="text-xs sm:text-base font-semibold truncate">
                        {new Date(selectedSensorData.installedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-2 sm:p-4 rounded-lg">
                      <p className="text-[10px] sm:text-sm text-gray-600">Last Reading</p>
                      <p className="text-xs sm:text-base font-semibold truncate">
                        {selectedSensorData.readings.length > 0 
                          ? new Date(selectedSensorData.readings[0].timestamp).toLocaleDateString()
                          : 'No readings'
                        }
                      </p>
                    </div>
                    <div className="bg-gray-50 p-2 sm:p-4 rounded-lg">
                      <p className="text-[10px] sm:text-sm text-gray-600">Readings</p>
                      <p className="text-xs sm:text-base font-semibold">{selectedSensorData.readings.length}</p>
                    </div>
                  </div>

                  {/* Historical Sensor Chart */}
                  {selectedSensorData.readings.length > 0 ? (
                    <SensorChart
                      readings={selectedSensorData.readings}
                      dataKey={
                        selectedSensorData.type === 'SOIL_MOISTURE' ? 'soilMoisture' :
                        selectedSensorData.type === 'HUMIDITY' ? 'humidity' :
                        selectedSensorData.type === 'PH' ? 'pH' : 'batteryLevel'
                      }
                      title={`${selectedSensorData.type.replace('_', ' ')} Readings`}
                      color="#2E7D32"
                    />
                  ) : (
                    <div className="text-center py-12 text-gray-500">
                      <span className="text-4xl mb-4 block">📊</span>
                      <p>No sensor readings available yet.</p>
                      <p className="text-sm">Data will appear here once the sensor starts sending readings.</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Latest Readings Table - Mobile Card View + Desktop Table */}
              {selectedSensorData.readings.length > 0 && (
                <Card className="slide-up">
                  <CardHeader>
                    <h3 className="text-sm sm:text-lg font-semibold">Recent Readings</h3>
                  </CardHeader>
                  <CardContent className="p-0 sm:p-6">
                    {/* Mobile Card View */}
                    <div className="sm:hidden divide-y divide-gray-200">
                      {selectedSensorData.readings.slice(0, 5).map((reading) => (
                        <div key={reading.id} className="p-3 hover:bg-gray-50">
                          <div className="flex justify-between items-start mb-2">
                            <p className="text-xs text-gray-500">
                              {new Date(reading.timestamp).toLocaleString([], { 
                                month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                              })}
                            </p>
                            <div className="flex items-center gap-1">
                              <div className="w-10 bg-gray-200 rounded-full h-1.5">
                                <div 
                                  className={`h-1.5 rounded-full ${
                                    reading.batteryLevel && reading.batteryLevel > 50 ? 'bg-green-500' :
                                    reading.batteryLevel && reading.batteryLevel > 20 ? 'bg-yellow-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${reading.batteryLevel}%` }}
                                ></div>
                              </div>
                              <span className="text-xs text-gray-600">{reading.batteryLevel?.toFixed(0)}%</span>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-center">
                            {reading.temperature !== null && (
                              <div>
                                <p className="text-[10px] text-gray-500">Temp</p>
                                <p className="text-sm font-semibold text-orange-600">{reading.temperature.toFixed(1)}°</p>
                              </div>
                            )}
                            {reading.humidity !== null && (
                              <div>
                                <p className="text-[10px] text-gray-500">Humidity</p>
                                <p className="text-sm font-semibold text-blue-600">{reading.humidity.toFixed(1)}%</p>
                              </div>
                            )}
                            {reading.soilMoisture !== null && (
                              <div>
                                <p className="text-[10px] text-gray-500">Soil</p>
                                <p className="text-sm font-semibold text-green-600">{reading.soilMoisture.toFixed(1)}%</p>
                              </div>
                            )}
                            {reading.pH !== null && (
                              <div>
                                <p className="text-[10px] text-gray-500">pH</p>
                                <p className="text-sm font-semibold">{reading.pH.toFixed(1)}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Desktop Table View */}
                    <div className="hidden sm:block overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead>
                          <tr>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Time
                            </th>
                            {selectedSensorData.readings[0].temperature !== null && (
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Temp
                              </th>
                            )}
                            {selectedSensorData.readings[0].humidity !== null && (
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Humidity
                              </th>
                            )}
                            {selectedSensorData.readings[0].soilMoisture !== null && (
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Soil
                              </th>
                            )}
                            {selectedSensorData.readings[0].pH !== null && (
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                pH
                              </th>
                            )}
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Battery
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {selectedSensorData.readings.slice(0, 10).map((reading) => (
                            <tr key={reading.id} className="hover:bg-gray-50">
                              <td className="px-3 py-2 whitespace-nowrap text-sm">
                                {new Date(reading.timestamp).toLocaleString([], {
                                  month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                })}
                              </td>
                              {reading.temperature !== null && (
                                <td className="px-3 py-2 whitespace-nowrap text-sm">
                                  {reading.temperature.toFixed(1)}°C
                                </td>
                              )}
                              {reading.humidity !== null && (
                                <td className="px-3 py-2 whitespace-nowrap text-sm">
                                  {reading.humidity.toFixed(1)}%
                                </td>
                              )}
                              {reading.soilMoisture !== null && (
                                <td className="px-3 py-2 whitespace-nowrap text-sm">
                                  {reading.soilMoisture.toFixed(1)}%
                                </td>
                              )}
                              {reading.pH !== null && (
                                <td className="px-3 py-2 whitespace-nowrap text-sm">
                                  {reading.pH.toFixed(1)}
                                </td>
                              )}
                              <td className="px-3 py-2 whitespace-nowrap text-sm">
                                <div className="flex items-center gap-2">
                                  <div className="w-12 bg-gray-200 rounded-full h-2">
                                    <div 
                                      className={`h-2 rounded-full ${
                                        reading.batteryLevel && reading.batteryLevel > 50 ? 'bg-green-500' :
                                        reading.batteryLevel && reading.batteryLevel > 20 ? 'bg-yellow-500' : 'bg-red-500'
                                      }`}
                                      style={{ width: `${reading.batteryLevel}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-xs">{reading.batteryLevel?.toFixed(0)}%</span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          ) : (
            <Card className="slide-up">
              <CardContent className="text-center py-12">
                <span className="text-4xl mb-4 block">📡</span>
                <h3 className="text-lg font-semibold mb-2">No Sensor Selected</h3>
                <p className="text-gray-600">Select a sensor from the list to view its details and readings.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};