import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useSensors } from '../hooks/useSensors';
import { useSensorSimulation } from '../hooks/useSensorSimulation';
import { useSampleUser } from '../hooks/useSampleUser';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { SensorChart } from '../components/charts/SensorChart';
import { LiveSensorChart } from '../components/charts/LiveSensorChart';
import { AlertBanner } from '../components/ui/AlertBanner';
import { 
  AddSensorModal, 
  ColdStorageModal, 
  ReportsModal, 
  SettingsModal, 
  SupportModal 
} from '../components/modals';

export const FarmerDashboard: React.FC = () => {
  const { user: authUser } = useAuth();
  const { userProfile } = useSampleUser();
  
  const displayName = userProfile?.user?.name || authUser?.name || 'Farmer';
  const farmName = userProfile?.user?.farmName || 'Farm';
  const userId = userProfile?.user?.id || authUser?.id || 'demo';
  
  const { sensors, isLoading, error, refreshSensors } = useSensors();
  
  const { 
    liveReadings, 
    sensorStatuses, 
    alerts, 
    dismissAlert, 
    clearAlerts,
    isSimulating 
  } = useSensorSimulation(sensors, 5000, true);

  const [showAddSensor, setShowAddSensor] = useState(false);
  const [showReports, setShowReports] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [showColdStorage, setShowColdStorage] = useState(false);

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

  const activeSensors = sensors.filter(sensor => sensor.status === 'ACTIVE');
  const latestReadings = sensors.flatMap(sensor => 
    sensor.readings.slice(0, 1).map(reading => ({ ...reading, sensorName: sensor.name }))
  );

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      <AlertBanner 
        alerts={alerts} 
        onDismiss={dismissAlert} 
        onClearAll={clearAlerts}
        maxVisible={3}
      />

      <div className="fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-barqata-carbon-dark mb-1 sm:mb-2">
              Welcome back, {displayName}!
            </h1>
            <p className="text-sm sm:text-base text-gray-600">Here's what's happening on your farm today.</p>
          </div>
          {isSimulating && (
            <div className="flex items-center gap-2 text-xs sm:text-sm text-green-600 bg-green-50 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full self-start sm:self-auto">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Live Monitoring
            </div>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6">
        <Card className="slide-up">
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center">
              <div className="bg-barqata-lime-accent p-2 sm:p-3 rounded-lg mr-2 sm:mr-4">
                <span className="text-lg sm:text-2xl">📡</span>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Total Sensors</p>
                <p className="text-lg sm:text-2xl font-bold text-barqata-carbon-dark">{sensors.length}</p>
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
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Active Sensors</p>
                <p className="text-lg sm:text-2xl font-bold text-barqata-carbon-dark">{activeSensors.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="slide-up col-span-2 sm:col-span-1">
          <CardContent className="p-3 sm:p-6">
            <div className="flex items-center">
              <div className="bg-barqata-lime-accent p-2 sm:p-3 rounded-lg mr-2 sm:mr-4">
                <span className="text-lg sm:text-2xl">🌱</span>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600">Farm</p>
                <p className="text-lg sm:text-2xl font-bold text-barqata-carbon-dark truncate max-w-[120px] sm:max-w-none">{farmName}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Sensor Data with Live Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-6">
        {sensors.slice(0, 2).map(sensor => {
          const liveStatus = sensorStatuses.get(sensor.id) || 'ACTIVE';
          const liveReading = liveReadings.get(sensor.id);
          
          return (
            <Card key={sensor.id} className="slide-up">
              <CardHeader>
                <div className="flex items-center justify-between w-full">
                  <h3 className="text-lg font-semibold">{sensor.name}</h3>
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    liveStatus === 'ACTIVE' 
                      ? 'bg-green-100 text-green-800'
                      : liveStatus === 'WARNING'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {liveStatus}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                {/* Live Reading Display */}
                {liveReading && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3 sm:mb-4 p-2 sm:p-3 bg-gray-50 rounded-lg">
                    {liveReading.temperature !== null && (
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Temp</p>
                        <p className="font-semibold">{liveReading.temperature.toFixed(1)}°C</p>
                      </div>
                    )}
                    {liveReading.humidity !== null && (
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Humidity</p>
                        <p className="font-semibold">{liveReading.humidity.toFixed(1)}%</p>
                      </div>
                    )}
                    {liveReading.soilMoisture !== null && (
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Soil</p>
                        <p className="font-semibold">{liveReading.soilMoisture.toFixed(1)}%</p>
                      </div>
                    )}
                    {liveReading.batteryLevel !== null && (
                      <div className="text-center">
                        <p className="text-xs text-gray-500">Battery</p>
                        <p className={`font-semibold ${liveReading.batteryLevel < 20 ? 'text-red-600' : ''}`}>
                          {liveReading.batteryLevel.toFixed(0)}%
                        </p>
                      </div>
                    )}
                  </div>
                )}
                
                {/* Live Updating Charts */}
                <div className="grid grid-cols-1 gap-2 sm:gap-3">
                  <LiveSensorChart
                    liveReading={liveReading}
                    historicalReadings={sensor.readings.slice(0, 10)}
                    dataKey="temperature"
                    title="Temperature"
                    thresholds={{ warning: 35, critical: 40 }}
                  />
                  <LiveSensorChart
                    liveReading={liveReading}
                    historicalReadings={sensor.readings.slice(0, 10)}
                    dataKey="humidity"
                    title="Humidity"
                    thresholds={{ warning: 90 }}
                  />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="slide-up">
        <CardHeader>
          <h3 className="text-base sm:text-lg font-semibold">Quick Actions</h3>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 sm:gap-4">
            <button 
              onClick={() => setShowAddSensor(true)}
              className="p-2 sm:p-4 border border-gray-200 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition-colors text-center min-h-[70px] sm:min-h-0"
            >
              <span className="text-xl sm:text-2xl mb-1 sm:mb-2 block">➕</span>
              <span className="text-xs sm:text-sm">Add Sensor</span>
            </button>
            <button 
              onClick={() => setShowReports(true)}
              className="p-2 sm:p-4 border border-gray-200 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition-colors text-center min-h-[70px] sm:min-h-0"
            >
              <span className="text-xl sm:text-2xl mb-1 sm:mb-2 block">📊</span>
              <span className="text-xs sm:text-sm">Reports</span>
            </button>
            <button 
              onClick={() => setShowColdStorage(true)}
              className="p-2 sm:p-4 border border-blue-200 rounded-lg hover:bg-blue-50 active:bg-blue-100 transition-colors text-center bg-blue-50/50 min-h-[70px] sm:min-h-0"
            >
              <span className="text-xl sm:text-2xl mb-1 sm:mb-2 block">❄️</span>
              <span className="text-xs sm:text-sm">Cold Storage</span>
            </button>
            <button 
              onClick={() => setShowSettings(true)}
              className="p-2 sm:p-4 border border-gray-200 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition-colors text-center min-h-[70px] sm:min-h-0"
            >
              <span className="text-xl sm:text-2xl mb-1 sm:mb-2 block">⚙️</span>
              <span className="text-xs sm:text-sm">Settings</span>
            </button>
            <button 
              onClick={() => setShowSupport(true)}
              className="p-2 sm:p-4 border border-gray-200 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition-colors text-center min-h-[70px] sm:min-h-0 col-span-3 sm:col-span-1"
            >
              <span className="text-xl sm:text-2xl mb-1 sm:mb-2 block">📞</span>
              <span className="text-xs sm:text-sm">Support</span>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Modals */}
      <AddSensorModal 
        isOpen={showAddSensor} 
        onClose={() => setShowAddSensor(false)}
        onSuccess={refreshSensors}
      />
      <ReportsModal 
        isOpen={showReports} 
        onClose={() => setShowReports(false)}
        sensors={sensors}
      />
      <ColdStorageModal
        isOpen={showColdStorage}
        onClose={() => setShowColdStorage(false)}
        farmerId={userId}
      />
      <SettingsModal 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)} 
      />
      <SupportModal 
        isOpen={showSupport} 
        onClose={() => setShowSupport(false)} 
      />
    </div>
  );
};