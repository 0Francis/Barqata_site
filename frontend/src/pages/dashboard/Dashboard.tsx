import { useState } from 'react';
import { useSensorSimulation } from '@/hooks/useSensorSimulation';
import FarmerDashboard from '@/components/dashboard/FarmerDashboard';
import AdminDashboard from '@/components/dashboard/AdminDashboard';

export default function Dashboard() {
  const [view, setView] = useState<'farmer' | 'admin'>('farmer');
  const { sensors, alerts, dismissAlert, markAlertRead } = useSensorSimulation();

  return (
    <div className="space-y-6">
      {/* View Toggle */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            {view === 'farmer' ? 'Monitor your farm in real-time' : 'Platform administration overview'}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-card rounded-lg border border-border p-1">
          <button
            onClick={() => setView('farmer')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              view === 'farmer' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Farmer View
          </button>
          <button
            onClick={() => setView('admin')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              view === 'admin' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Admin View
          </button>
        </div>
      </div>

      {view === 'farmer' ? (
        <FarmerDashboard sensors={sensors} alerts={alerts} dismissAlert={dismissAlert} markAlertRead={markAlertRead} />
      ) : (
        <AdminDashboard />
      )}
    </div>
  );
}
