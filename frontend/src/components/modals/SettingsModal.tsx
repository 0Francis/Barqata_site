import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose
}) => {
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      sms: false,
      push: true
    },
    alerts: {
      highTemp: 35,
      lowTemp: 5,
      lowBattery: 15,
      lowMoisture: 20
    },
    display: {
      temperatureUnit: 'celsius',
      refreshInterval: 5000
    }
  });

  const handleSave = () => {
    // In a real app, this would save to backend
    localStorage.setItem('barqata_settings', JSON.stringify(settings));
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Settings" size="md">
      <div className="space-y-6">
        {/* Notification Settings */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Notifications</h4>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Email Notifications</span>
              <input
                type="checkbox"
                checked={settings.notifications.email}
                onChange={e => setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, email: e.target.checked }
                })}
                className="w-5 h-5 text-barqata-green rounded focus:ring-barqata-green"
              />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-gray-700">SMS Alerts</span>
              <input
                type="checkbox"
                checked={settings.notifications.sms}
                onChange={e => setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, sms: e.target.checked }
                })}
                className="w-5 h-5 text-barqata-green rounded focus:ring-barqata-green"
              />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-gray-700">Push Notifications</span>
              <input
                type="checkbox"
                checked={settings.notifications.push}
                onChange={e => setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, push: e.target.checked }
                })}
                className="w-5 h-5 text-barqata-green rounded focus:ring-barqata-green"
              />
            </label>
          </div>
        </div>

        {/* Alert Thresholds */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Alert Thresholds</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">High Temp (°C)</label>
              <input
                type="number"
                value={settings.alerts.highTemp}
                onChange={e => setSettings({
                  ...settings,
                  alerts: { ...settings.alerts, highTemp: parseInt(e.target.value) }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Low Temp (°C)</label>
              <input
                type="number"
                value={settings.alerts.lowTemp}
                onChange={e => setSettings({
                  ...settings,
                  alerts: { ...settings.alerts, lowTemp: parseInt(e.target.value) }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Low Battery (%)</label>
              <input
                type="number"
                value={settings.alerts.lowBattery}
                onChange={e => setSettings({
                  ...settings,
                  alerts: { ...settings.alerts, lowBattery: parseInt(e.target.value) }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Low Moisture (%)</label>
              <input
                type="number"
                value={settings.alerts.lowMoisture}
                onChange={e => setSettings({
                  ...settings,
                  alerts: { ...settings.alerts, lowMoisture: parseInt(e.target.value) }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
              />
            </div>
          </div>
        </div>

        {/* Display Settings */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Display</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Temperature Unit</label>
              <select
                value={settings.display.temperatureUnit}
                onChange={e => setSettings({
                  ...settings,
                  display: { ...settings.display, temperatureUnit: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
              >
                <option value="celsius">Celsius (°C)</option>
                <option value="fahrenheit">Fahrenheit (°F)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Refresh Interval</label>
              <select
                value={settings.display.refreshInterval}
                onChange={e => setSettings({
                  ...settings,
                  display: { ...settings.display, refreshInterval: parseInt(e.target.value) }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
              >
                <option value={3000}>3 seconds</option>
                <option value={5000}>5 seconds</option>
                <option value={10000}>10 seconds</option>
                <option value={30000}>30 seconds</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t">
          <Button type="button" variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="button" variant="primary" onClick={handleSave} className="flex-1">
            Save Settings
          </Button>
        </div>
      </div>
    </Modal>
  );
};
