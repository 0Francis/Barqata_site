import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useSensors } from '../hooks/useSensors';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { SensorChart } from '../components/charts/SensorChart';

// TEMPORARY: Mock user data for investor demo. Restore after backend fixes.
const DEMO_USER = {
  id: 'demo-farmer-001',
  email: 'demo.farmer@barqata.com',
  role: 'FARMER' as const,
  name: 'Demo Farmer',
  farmName: 'Merti Pilot Farm'
};

export const FarmerDashboard: React.FC = () => {
  const { user: authUser } = useAuth();
  // TEMPORARY: Use mock user if no authenticated user (for investor demo)
  const user = authUser || DEMO_USER;
  const { sensors, isLoading, error } = useSensors();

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
    <div className="p-6 space-y-6">
      <div className="fade-in">
        <h1 className="text-3xl font-bold text-barqata-carbon-dark mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">Here's what's happening on your farm today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="slide-up">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="bg-barqata-lime-accent p-3 rounded-lg mr-4">
                <span className="text-2xl">📡</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Sensors</p>
                <p className="text-2xl font-bold text-barqata-carbon-dark">{sensors.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="slide-up">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="bg-barqata-lime-accent p-3 rounded-lg mr-4">
                <span className="text-2xl">✅</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Sensors</p>
                <p className="text-2xl font-bold text-barqata-carbon-dark">{activeSensors.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="slide-up">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="bg-barqata-lime-accent p-3 rounded-lg mr-4">
                <span className="text-2xl">🌱</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Farm Size</p>
                <p className="text-2xl font-bold text-barqata-carbon-dark">{user?.farmName}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Sensor Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sensors.slice(0, 2).map(sensor => (
          <Card key={sensor.id} className="slide-up">
            <CardHeader>
              <h3 className="text-lg font-semibold">{sensor.name}</h3>
              <span className={`text-sm px-2 py-1 rounded-full ${
                sensor.status === 'ACTIVE' 
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {sensor.status}
              </span>
            </CardHeader>
            <CardContent>
              {sensor.readings.length > 0 ? (
                <SensorChart
                  readings={sensor.readings.slice(0, 24)}
                  dataKey={sensor.type === 'SOIL_MOISTURE' ? 'soilMoisture' : 
                          sensor.type === 'TEMPERATURE' ? 'temperature' : 
                          sensor.type === 'HUMIDITY' ? 'humidity' : 'batteryLevel'}
                  title={`${sensor.type.replace('_', ' ')} Readings`}
                />
              ) : (
                <p className="text-gray-500 text-center py-8">No readings available</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="slide-up">
        <CardHeader>
          <h3 className="text-lg font-semibold">Quick Actions</h3>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center">
              <span className="text-2xl mb-2 block">➕</span>
              Add Sensor
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center">
              <span className="text-2xl mb-2 block">📊</span>
              View Reports
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center">
              <span className="text-2xl mb-2 block">⚙️</span>
              Settings
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center">
              <span className="text-2xl mb-2 block">📞</span>
              Support
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};