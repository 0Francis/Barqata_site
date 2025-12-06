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
    <div className="p-6 space-y-6">
      {/* Alerts */}
      <AlertBanner 
        alerts={alerts} 
        onDismiss={dismissAlert} 
        onClearAll={clearAlerts}
        maxVisible={3}
      />

      <div className="fade-in">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-barqata-carbon-dark mb-2">
              Sensor Management
            </h1>
            <p className="text-gray-600">Monitor and manage all your farm sensors</p>
          </div>
          <div className="flex items-center gap-4">
            {isSimulating && (
              <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Live
              </div>
            )}
            <Button onClick={refreshSensors}>
              Refresh Data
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
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-semibold flex items-center space-x-2">
                        <span className="text-2xl">{getTypeIcon(selectedSensorData.type)}</span>
                        <span>{selectedSensorData.name}</span>
                      </h3>
                      <p className="text-gray-600 mt-1">
                        {selectedSensorData.type.replace('_', ' ')} • {selectedSensorData.location || 'No location'}
                      </p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <select
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value as any)}
                        className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-barqata-green"
                      >
                        <option value="1d">Last 24 Hours</option>
                        <option value="7d">Last 7 Days</option>
                        <option value="30d">Last 30 Days</option>
                      </select>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedSensorData.status)}`}>
                        {selectedSensorData.status}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Live Reading Display */}
                  {liveReadings.get(selectedSensorData.id) && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
                      <div className="text-center">
                        <p className="text-xs text-gray-500">🌡️ Temperature</p>
                        <p className="text-xl font-bold text-orange-600">
                          {liveReadings.get(selectedSensorData.id)?.temperature?.toFixed(1) || 'N/A'}°C
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500">💨 Humidity</p>
                        <p className="text-xl font-bold text-blue-600">
                          {liveReadings.get(selectedSensorData.id)?.humidity?.toFixed(1) || 'N/A'}%
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500">💧 Soil Moisture</p>
                        <p className="text-xl font-bold text-green-600">
                          {liveReadings.get(selectedSensorData.id)?.soilMoisture?.toFixed(1) || 'N/A'}%
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-500">🔋 Battery</p>
                        <p className={`text-xl font-bold ${(liveReadings.get(selectedSensorData.id)?.batteryLevel || 100) < 20 ? 'text-red-600' : 'text-gray-700'}`}>
                          {liveReadings.get(selectedSensorData.id)?.batteryLevel?.toFixed(0) || 'N/A'}%
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Live Charts */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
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

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Installed</p>
                      <p className="font-semibold">
                        {new Date(selectedSensorData.installedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Last Reading</p>
                      <p className="font-semibold">
                        {selectedSensorData.readings.length > 0 
                          ? new Date(selectedSensorData.readings[0].timestamp).toLocaleString()
                          : 'No readings'
                        }
                      </p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Total Readings</p>
                      <p className="font-semibold">{selectedSensorData.readings.length}</p>
                    </div>
                  </div>

                  {/* Historical Sensor Chart */}
                  {selectedSensorData.readings.length > 0 ? (
                    <SensorChart
                      readings={selectedSensorData.readings}
                      dataKey={
                        selectedSensorData.type === 'SOIL_MOISTURE' ? 'soilMoisture' :
                        selectedSensorData.type === 'TEMPERATURE' ? 'temperature' :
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

              {/* Latest Readings Table */}
              {selectedSensorData.readings.length > 0 && (
                <Card className="slide-up">
                  <CardHeader>
                    <h3 className="text-lg font-semibold">Recent Readings</h3>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead>
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Time
                            </th>
                            {selectedSensorData.readings[0].temperature !== null && (
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Temp (°C)
                              </th>
                            )}
                            {selectedSensorData.readings[0].humidity !== null && (
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Humidity (%)
                              </th>
                            )}
                            {selectedSensorData.readings[0].soilMoisture !== null && (
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Soil Moisture (%)
                              </th>
                            )}
                            {selectedSensorData.readings[0].pH !== null && (
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                pH
                              </th>
                            )}
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Battery
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {selectedSensorData.readings.slice(0, 10).map((reading) => (
                            <tr key={reading.id} className="hover:bg-gray-50">
                              <td className="px-4 py-3 whitespace-nowrap text-sm">
                                {new Date(reading.timestamp).toLocaleString()}
                              </td>
                              {reading.temperature !== null && (
                                <td className="px-4 py-3 whitespace-nowrap text-sm">
                                  {reading.temperature.toFixed(1)}
                                </td>
                              )}
                              {reading.humidity !== null && (
                                <td className="px-4 py-3 whitespace-nowrap text-sm">
                                  {reading.humidity.toFixed(1)}
                                </td>
                              )}
                              {reading.soilMoisture !== null && (
                                <td className="px-4 py-3 whitespace-nowrap text-sm">
                                  {reading.soilMoisture.toFixed(1)}
                                </td>
                              )}
                              {reading.pH !== null && (
                                <td className="px-4 py-3 whitespace-nowrap text-sm">
                                  {reading.pH.toFixed(1)}
                                </td>
                              )}
                              <td className="px-4 py-3 whitespace-nowrap text-sm">
                                <div className="flex items-center">
                                  <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                                    <div 
                                      className={`h-2 rounded-full ${
                                        reading.batteryLevel && reading.batteryLevel > 50 ? 'bg-green-500' :
                                        reading.batteryLevel && reading.batteryLevel > 20 ? 'bg-yellow-500' : 'bg-red-500'
                                      }`}
                                      style={{ width: `${reading.batteryLevel}%` }}
                                    ></div>
                                  </div>
                                  <span>{reading.batteryLevel}%</span>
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