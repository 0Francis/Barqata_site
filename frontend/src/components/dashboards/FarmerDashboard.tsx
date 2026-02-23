import { useState, useEffect } from 'react';
import { Droplets, Wind, FlaskConical, Battery, Bell, BellOff, Sun, Zap, PlugZap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SensorReading, Alert, generateSensorHistory, generateSolarData } from '@/lib/mock-data';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Legend } from 'recharts';
import ColdStorageBooking from './ColdStorageBooking';

const sensorIcons = {
  soil_moisture: Droplets,
  humidity: Wind,
  ph: FlaskConical,
  battery: Battery,
};

const statusColors = {
  normal: 'bg-success/10 text-success border-success/20',
  warning: 'bg-warning/10 text-warning border-warning/20',
  critical: 'bg-destructive/10 text-destructive border-destructive/20',
};

interface Props {
  sensors: SensorReading[];
  alerts: Alert[];
  dismissAlert: (id: string) => void;
  markAlertRead: (id: string) => void;
}

export default function FarmerDashboard({ sensors, alerts, dismissAlert, markAlertRead }: Props) {
  const [chartData, setChartData] = useState(generateSensorHistory());
  const [solarData] = useState(generateSolarData());

  useEffect(() => {
    const interval = setInterval(() => {
      setChartData(generateSensorHistory());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const unreadAlerts = alerts.filter(a => !a.read);

  return (
    <div className="space-y-6">
      {/* Sensor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sensors.map(s => {
          const Icon = sensorIcons[s.type];
          return (
            <Card key={s.id} className="border-border">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{s.name}</p>
                      <p className="text-xs text-muted-foreground">{s.location}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${statusColors[s.status]}`}>
                    {s.status}
                  </span>
                </div>
                <div className="mt-3">
                  <span className="text-2xl font-bold">{s.value}</span>
                  <span className="text-sm text-muted-foreground ml-1">{s.unit}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Updated {s.timestamp.toLocaleTimeString()}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Alerts */}
      {unreadAlerts.length > 0 && (
        <Card className="border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Bell className="h-5 w-5 text-warning" /> Smart Alerts ({unreadAlerts.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {unreadAlerts.slice(0, 5).map(a => (
              <div key={a.id} className={`flex items-center justify-between p-3 rounded-lg text-sm ${
                a.severity === 'critical' ? 'bg-destructive/5' : 'bg-warning/5'
              }`}>
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${a.severity === 'critical' ? 'bg-destructive' : 'bg-warning'}`} />
                  <span>{a.message}</span>
                </div>
                <div className="flex gap-1">
                  <Button size="sm" variant="ghost" onClick={() => markAlertRead(a.id)}>Read</Button>
                  <Button size="sm" variant="ghost" onClick={() => dismissAlert(a.id)}><BellOff className="h-3 w-3" /></Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-border">
          <CardHeader><CardTitle className="text-lg">24-Hour Sensor Trends</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" dataKey="moisture" stroke="hsl(210, 75%, 46%)" name="Moisture %" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="humidity" stroke="hsl(122, 73%, 33%)" name="Humidity %" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Sun className="h-5 w-5 text-accent" /> Solar Energy</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={solarData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" unit=" kWh" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} />
                <Legend />
                <Area type="monotone" dataKey="generation" fill="hsl(44, 95%, 56%, 0.2)" stroke="hsl(44, 95%, 56%)" name="Generation" strokeWidth={2} />
                <Area type="monotone" dataKey="consumption" fill="hsl(210, 75%, 46%, 0.2)" stroke="hsl(210, 75%, 46%)" name="Consumption" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Solar Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: Sun, label: 'Current Output', value: '12.4 kWh', sub: '85% efficiency' },
          { icon: Zap, label: 'Daily Generation', value: '18.7 kWh', sub: 'Above average' },
          { icon: PlugZap, label: 'Battery Level', value: '78%', sub: 'Charging' },
        ].map(s => (
          <Card key={s.label} className="border-border">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                <s.icon className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-xl font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.sub}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Cold Storage Booking */}
      <ColdStorageBooking />
    </div>
  );
}
