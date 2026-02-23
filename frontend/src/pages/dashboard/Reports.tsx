import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileBarChart, Download, TrendingUp } from 'lucide-react';
import { generateSensorHistory } from '@/lib/mock-data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useToast } from '@/hooks/use-toast';

const reportData = generateSensorHistory(30).filter((_, i) => i % 3 === 0).map((d, i) => ({
  day: `Day ${i + 1}`,
  moisture: Math.round(d.moisture),
  humidity: Math.round(d.humidity),
}));

const summaryStats = [
  { label: 'Avg Soil Moisture', value: '54.2%', trend: '+2.1%' },
  { label: 'Avg Humidity', value: '67.8%', trend: '-1.3%' },
  { label: 'Avg pH Level', value: '6.4', trend: 'Optimal' },
  { label: 'Solar Efficiency', value: '87.5%', trend: '+3.2%' },
];

export default function Reports() {
  const { toast } = useToast();
  const [exporting, setExporting] = useState(false);

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      const csv = 'Day,Moisture,Humidity\n' + reportData.map(d => `${d.day},${d.moisture},${d.humidity}`).join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'barqata-report.csv';
      a.click();
      URL.revokeObjectURL(url);
      setExporting(false);
      toast({ title: 'Report exported!', description: 'CSV file downloaded.' });
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold">Reports</h1>
          <p className="text-sm text-muted-foreground">30-day farming analytics and export</p>
        </div>
        <Button onClick={handleExport} disabled={exporting}>
          <Download className="mr-2 h-4 w-4" /> {exporting ? 'Exporting...' : 'Export CSV'}
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryStats.map(s => (
          <Card key={s.label} className="border-border">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-2xl font-bold mt-1">{s.value}</p>
              <p className="text-xs text-primary flex items-center gap-1 mt-1"><TrendingUp className="h-3 w-3" /> {s.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart */}
      <Card className="border-border">
        <CardHeader><CardTitle className="text-lg flex items-center gap-2"><FileBarChart className="h-5 w-5" /> 30-Day Sensor Averages</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={reportData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="moisture" fill="hsl(210, 75%, 46%)" name="Moisture %" radius={[4, 4, 0, 0]} />
              <Bar dataKey="humidity" fill="hsl(122, 73%, 33%)" name="Humidity %" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
