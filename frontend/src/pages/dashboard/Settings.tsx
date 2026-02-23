import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Settings as SettingsIcon, Bell, Gauge, Palette, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const defaultSettings = {
  emailAlerts: true,
  smsAlerts: false,
  criticalOnly: false,
  moistureMin: '30',
  moistureMax: '80',
  humidityMax: '85',
  phMin: '6.0',
  phMax: '6.8',
  refreshRate: '5',
  compactCards: false,
};

export default function SettingsPage() {
  const { toast } = useToast();
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('barqata-settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });
  const [activeTab, setActiveTab] = useState('notifications');

  useEffect(() => {
    localStorage.setItem('barqata-settings', JSON.stringify(settings));
  }, [settings]);

  const handleSave = () => {
    localStorage.setItem('barqata-settings', JSON.stringify(settings));
    toast({ title: 'Settings saved', description: 'Your preferences have been stored locally.' });
  };

  const tabs = [
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'thresholds', label: 'Thresholds', icon: Gauge },
    { id: 'display', label: 'Display', icon: Palette },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2"><SettingsIcon className="h-6 w-6" /> Settings</h1>
        <p className="text-sm text-muted-foreground">Configure your demo dashboard preferences</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === t.id ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:text-foreground border border-border'
            }`}
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      <Card className="border-border">
        <CardHeader><CardTitle className="text-lg">{tabs.find(t => t.id === activeTab)?.label}</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          {activeTab === 'notifications' && (
            <>
              <div className="flex items-center justify-between">
                <div><p className="font-medium text-sm">Email Alerts</p><p className="text-xs text-muted-foreground">Receive alerts via email</p></div>
                <Switch checked={settings.emailAlerts} onCheckedChange={v => setSettings({ ...settings, emailAlerts: v })} />
              </div>
              <div className="flex items-center justify-between">
                <div><p className="font-medium text-sm">SMS Alerts</p><p className="text-xs text-muted-foreground">Receive alerts via SMS</p></div>
                <Switch checked={settings.smsAlerts} onCheckedChange={v => setSettings({ ...settings, smsAlerts: v })} />
              </div>
              <div className="flex items-center justify-between">
                <div><p className="font-medium text-sm">Critical Only</p><p className="text-xs text-muted-foreground">Only receive critical severity alerts</p></div>
                <Switch checked={settings.criticalOnly} onCheckedChange={v => setSettings({ ...settings, criticalOnly: v })} />
              </div>
            </>
          )}

          {activeTab === 'thresholds' && (
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium mb-1.5">Moisture Min (%)</label><Input value={settings.moistureMin} onChange={e => setSettings({ ...settings, moistureMin: e.target.value })} /></div>
              <div><label className="block text-sm font-medium mb-1.5">Moisture Max (%)</label><Input value={settings.moistureMax} onChange={e => setSettings({ ...settings, moistureMax: e.target.value })} /></div>
              <div><label className="block text-sm font-medium mb-1.5">Humidity Max (%)</label><Input value={settings.humidityMax} onChange={e => setSettings({ ...settings, humidityMax: e.target.value })} /></div>
              <div><label className="block text-sm font-medium mb-1.5">pH Min</label><Input value={settings.phMin} onChange={e => setSettings({ ...settings, phMin: e.target.value })} /></div>
              <div><label className="block text-sm font-medium mb-1.5">pH Max</label><Input value={settings.phMax} onChange={e => setSettings({ ...settings, phMax: e.target.value })} /></div>
            </div>
          )}

          {activeTab === 'display' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-1.5">Refresh Rate (seconds)</label>
                <Input value={settings.refreshRate} onChange={e => setSettings({ ...settings, refreshRate: e.target.value })} type="number" min="1" max="60" />
              </div>
              <div className="flex items-center justify-between">
                <div><p className="font-medium text-sm">Compact Cards</p><p className="text-xs text-muted-foreground">Use smaller sensor cards</p></div>
                <Switch checked={settings.compactCards} onCheckedChange={v => setSettings({ ...settings, compactCards: v })} />
              </div>
            </>
          )}

          <Button onClick={handleSave}><Save className="mr-2 h-4 w-4" /> Save Settings</Button>
        </CardContent>
      </Card>
    </div>
  );
}
