import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { apiService } from '../../services/api';

interface FarmerSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  highTempThreshold: number;
  lowTempThreshold: number;
  highHumidityThreshold: number;
  lowHumidityThreshold: number;
  lowMoistureThreshold: number;
  highMoistureThreshold: number;
  lowBatteryThreshold: number;
  temperatureUnit: string;
  refreshInterval: number;
  showTemperatureWidget: boolean;
  showHumidityWidget: boolean;
  showMoistureWidget: boolean;
  showBatteryWidget: boolean;
  showAlertsWidget: boolean;
}

const DEFAULT_SETTINGS: FarmerSettings = {
  emailNotifications: true,
  smsNotifications: false,
  pushNotifications: true,
  highTempThreshold: 35,
  lowTempThreshold: 5,
  highHumidityThreshold: 90,
  lowHumidityThreshold: 30,
  lowMoistureThreshold: 20,
  highMoistureThreshold: 80,
  lowBatteryThreshold: 15,
  temperatureUnit: 'celsius',
  refreshInterval: 5000,
  showTemperatureWidget: true,
  showHumidityWidget: true,
  showMoistureWidget: true,
  showBatteryWidget: true,
  showAlertsWidget: true,
};

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSettingsChange?: (settings: FarmerSettings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onSettingsChange
}) => {
  const [settings, setSettings] = useState<FarmerSettings>(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'notifications' | 'thresholds' | 'display' | 'widgets'>('notifications');

  useEffect(() => {
    if (isOpen) {
      loadSettings();
    }
  }, [isOpen]);

  const loadSettings = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiService.get<{ success: boolean; data: FarmerSettings }>('/settings');
      if (response.success && response.data) {
        setSettings(response.data);
      }
    } catch (err) {
      // Use defaults if API fails
      console.warn('Failed to load settings, using defaults');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const response = await apiService.put<{ success: boolean; data: FarmerSettings; message: string }>('/settings', settings);
      if (response.success) {
        setSuccessMessage('Settings saved successfully!');
        onSettingsChange?.(response.data);
        // Also save to localStorage for immediate use
        localStorage.setItem('barqata_settings', JSON.stringify(response.data));
        setTimeout(() => {
          setSuccessMessage(null);
          onClose();
        }, 1500);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    if (!confirm('Reset all settings to defaults?')) return;
    setIsSaving(true);
    try {
      const response = await apiService.post<{ success: boolean; data: FarmerSettings }>('/settings/reset');
      if (response.success) {
        setSettings(response.data);
        setSuccessMessage('Settings reset to defaults');
        localStorage.removeItem('barqata_settings');
      }
    } catch (err) {
      setError('Failed to reset settings');
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = [
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'thresholds', label: 'Thresholds', icon: '⚠️' },
    { id: 'display', label: 'Display', icon: '🖥️' },
    { id: 'widgets', label: 'Widgets', icon: '📊' },
  ];

  if (isLoading) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Settings" size="lg">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-barqata-green"></div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Settings" size="lg">
      <div className="space-y-4">
        {/* Status Messages */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
            {error}
          </div>
        )}
        {successMessage && (
          <div className="p-3 bg-green-50 border border-green-200 text-green-600 rounded-lg text-sm">
            {successMessage}
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex border-b overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-barqata-green text-barqata-green'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <span>{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="space-y-3">
            <p className="text-sm text-gray-600">Choose how you want to receive alerts</p>
            <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
              <div>
                <p className="font-medium text-sm">Email Notifications</p>
                <p className="text-xs text-gray-500">Receive updates via email</p>
              </div>
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={e => setSettings({ ...settings, emailNotifications: e.target.checked })}
                className="w-5 h-5 text-barqata-green rounded focus:ring-barqata-green"
              />
            </label>
            <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
              <div>
                <p className="font-medium text-sm">SMS Alerts</p>
                <p className="text-xs text-gray-500">Receive critical alerts via SMS</p>
              </div>
              <input
                type="checkbox"
                checked={settings.smsNotifications}
                onChange={e => setSettings({ ...settings, smsNotifications: e.target.checked })}
                className="w-5 h-5 text-barqata-green rounded focus:ring-barqata-green"
              />
            </label>
            <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
              <div>
                <p className="font-medium text-sm">Push Notifications</p>
                <p className="text-xs text-gray-500">Browser push notifications</p>
              </div>
              <input
                type="checkbox"
                checked={settings.pushNotifications}
                onChange={e => setSettings({ ...settings, pushNotifications: e.target.checked })}
                className="w-5 h-5 text-barqata-green rounded focus:ring-barqata-green"
              />
            </label>
          </div>
        )}

        {/* Thresholds Tab */}
        {activeTab === 'thresholds' && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">Set alert thresholds for sensor readings</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">High Temp (°C)</label>
                <input
                  type="number"
                  value={settings.highTempThreshold}
                  onChange={e => setSettings({ ...settings, highTempThreshold: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Low Temp (°C)</label>
                <input
                  type="number"
                  value={settings.lowTempThreshold}
                  onChange={e => setSettings({ ...settings, lowTempThreshold: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">High Humidity (%)</label>
                <input
                  type="number"
                  value={settings.highHumidityThreshold}
                  onChange={e => setSettings({ ...settings, highHumidityThreshold: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Low Humidity (%)</label>
                <input
                  type="number"
                  value={settings.lowHumidityThreshold}
                  onChange={e => setSettings({ ...settings, lowHumidityThreshold: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Low Moisture (%)</label>
                <input
                  type="number"
                  value={settings.lowMoistureThreshold}
                  onChange={e => setSettings({ ...settings, lowMoistureThreshold: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Low Battery (%)</label>
                <input
                  type="number"
                  value={settings.lowBatteryThreshold}
                  onChange={e => setSettings({ ...settings, lowBatteryThreshold: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
                />
              </div>
            </div>
          </div>
        )}

        {/* Display Tab */}
        {activeTab === 'display' && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">Customize your dashboard display</p>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Temperature Unit</label>
              <select
                value={settings.temperatureUnit}
                onChange={e => setSettings({ ...settings, temperatureUnit: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
              >
                <option value="celsius">Celsius (°C)</option>
                <option value="fahrenheit">Fahrenheit (°F)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Data Refresh Interval</label>
              <select
                value={settings.refreshInterval}
                onChange={e => setSettings({ ...settings, refreshInterval: parseInt(e.target.value) })}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
              >
                <option value={3000}>3 seconds (High frequency)</option>
                <option value={5000}>5 seconds (Recommended)</option>
                <option value={10000}>10 seconds</option>
                <option value={30000}>30 seconds (Low frequency)</option>
              </select>
            </div>
          </div>
        )}

        {/* Widgets Tab */}
        {activeTab === 'widgets' && (
          <div className="space-y-3">
            <p className="text-sm text-gray-600">Choose which widgets to display on your dashboard</p>
            <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
              <span className="text-sm font-medium">Temperature Widget</span>
              <input
                type="checkbox"
                checked={settings.showTemperatureWidget}
                onChange={e => setSettings({ ...settings, showTemperatureWidget: e.target.checked })}
                className="w-5 h-5 text-barqata-green rounded focus:ring-barqata-green"
              />
            </label>
            <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
              <span className="text-sm font-medium">Humidity Widget</span>
              <input
                type="checkbox"
                checked={settings.showHumidityWidget}
                onChange={e => setSettings({ ...settings, showHumidityWidget: e.target.checked })}
                className="w-5 h-5 text-barqata-green rounded focus:ring-barqata-green"
              />
            </label>
            <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
              <span className="text-sm font-medium">Soil Moisture Widget</span>
              <input
                type="checkbox"
                checked={settings.showMoistureWidget}
                onChange={e => setSettings({ ...settings, showMoistureWidget: e.target.checked })}
                className="w-5 h-5 text-barqata-green rounded focus:ring-barqata-green"
              />
            </label>
            <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
              <span className="text-sm font-medium">Battery Widget</span>
              <input
                type="checkbox"
                checked={settings.showBatteryWidget}
                onChange={e => setSettings({ ...settings, showBatteryWidget: e.target.checked })}
                className="w-5 h-5 text-barqata-green rounded focus:ring-barqata-green"
              />
            </label>
            <label className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
              <span className="text-sm font-medium">Alerts Widget</span>
              <input
                type="checkbox"
                checked={settings.showAlertsWidget}
                onChange={e => setSettings({ ...settings, showAlertsWidget: e.target.checked })}
                className="w-5 h-5 text-barqata-green rounded focus:ring-barqata-green"
              />
            </label>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t">
          <Button 
            type="button" 
            variant="outline" 
            onClick={handleReset} 
            disabled={isSaving}
            className="sm:flex-none text-sm"
          >
            Reset to Defaults
          </Button>
          <div className="flex gap-2 flex-1 sm:justify-end">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1 sm:flex-none">
              Cancel
            </Button>
            <Button 
              type="button" 
              variant="primary" 
              onClick={handleSave} 
              isLoading={isSaving}
              className="flex-1 sm:flex-none"
            >
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
