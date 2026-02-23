import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Thermometer, Snowflake, Box } from 'lucide-react';
import { mockColdStorage, mockBookings } from '@/lib/mock-data';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function generateTempHistory(target: number) {
  const data = [];
  for (let i = 24; i >= 0; i--) {
    data.push({
      time: `${(24 - i).toString().padStart(2, '0')}:00`,
      temp: target + (Math.random() - 0.5) * 2,
    });
  }
  return data;
}

const statusColors = { online: 'bg-success/10 text-success', offline: 'bg-destructive/10 text-destructive', maintenance: 'bg-warning/10 text-warning' };

export default function ColdStoragePage() {
  const [units] = useState(mockColdStorage);
  const [selected, setSelected] = useState(units[0].id);
  const [tempData, setTempData] = useState(generateTempHistory(units[0].targetTemp));

  useEffect(() => {
    const unit = units.find(u => u.id === selected);
    if (unit) setTempData(generateTempHistory(unit.targetTemp));
  }, [selected, units]);

  const selectedUnit = units.find(u => u.id === selected)!;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Cold Storage</h1>
        <p className="text-sm text-muted-foreground">Monitor storage units and bookings</p>
      </div>

      {/* Unit Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {units.map(u => (
          <Card
            key={u.id}
            className={`border-border cursor-pointer transition-shadow hover:shadow-md ${selected === u.id ? 'ring-2 ring-primary' : ''}`}
            onClick={() => setSelected(u.id)}
          >
            <CardContent className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <Snowflake className="h-4 w-4 text-info" />
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[u.status]}`}>{u.status}</span>
              </div>
              <p className="font-medium text-sm">{u.name}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold">{u.temperature}°C</span>
                <span className="text-xs text-muted-foreground">/ {u.targetTemp}°C</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary rounded-full h-2 transition-all" style={{ width: `${(u.used / u.capacity) * 100}%` }} />
              </div>
              <p className="text-xs text-muted-foreground">{u.used}/{u.capacity} kg used</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Temperature Chart */}
      <Card className="border-border">
        <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Thermometer className="h-5 w-5" /> {selectedUnit.name} — Temperature History</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={tempData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="time" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" unit="°C" />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="temp" stroke="hsl(210, 75%, 46%)" strokeWidth={2} dot={false} name="Temperature" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Bookings */}
      <Card className="border-border">
        <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Box className="h-5 w-5" /> Recent Bookings</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="text-left py-3 px-2 font-medium">Farmer</th>
                  <th className="text-left py-3 px-2 font-medium">Product</th>
                  <th className="text-left py-3 px-2 font-medium hidden sm:table-cell">Qty (kg)</th>
                  <th className="text-left py-3 px-2 font-medium hidden md:table-cell">Tier</th>
                  <th className="text-left py-3 px-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockBookings.map(b => (
                  <tr key={b.id} className="border-b border-border last:border-0">
                    <td className="py-3 px-2 font-medium">{b.farmerName}</td>
                    <td className="py-3 px-2 text-muted-foreground">{b.product}</td>
                    <td className="py-3 px-2 hidden sm:table-cell">{b.quantity}</td>
                    <td className="py-3 px-2 capitalize hidden md:table-cell">{b.tier}</td>
                    <td className="py-3 px-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        b.status === 'confirmed' ? 'bg-success/10 text-success' : b.status === 'pending' ? 'bg-warning/10 text-warning' : 'bg-muted text-muted-foreground'
                      }`}>{b.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
