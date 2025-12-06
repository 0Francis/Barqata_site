import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { sensorService } from '../../services/sensors';

interface AddSensorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const SENSOR_TYPES = [
  { value: 'SOIL_MOISTURE', label: 'Soil Moisture', icon: '💧' },
  { value: 'TEMPERATURE', label: 'Temperature', icon: '🌡️' },
  { value: 'HUMIDITY', label: 'Humidity', icon: '💨' },
  { value: 'PH', label: 'pH Level', icon: '🧪' },
  { value: 'MULTI_PARAMETER', label: 'Multi-Parameter', icon: '📊' }
];

export const AddSensorModal: React.FC<AddSensorModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'SOIL_MOISTURE',
    location: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await sensorService.createSensor({
        name: formData.name,
        type: formData.type,
        location: formData.location || undefined
      });
      
      onSuccess();
      onClose();
      setFormData({ name: '', type: 'SOIL_MOISTURE', location: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add sensor');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Sensor" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sensor Name *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., Field A Moisture Sensor"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sensor Type *
          </label>
          <div className="grid grid-cols-2 gap-2">
            {SENSOR_TYPES.map(type => (
              <button
                key={type.value}
                type="button"
                onClick={() => setFormData({ ...formData, type: type.value })}
                className={`p-3 border rounded-lg text-left transition-colors ${
                  formData.type === type.value
                    ? 'border-barqata-green bg-barqata-lime-accent'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <span className="text-xl mr-2">{type.icon}</span>
                <span className="text-sm font-medium">{type.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location (optional)
          </label>
          <input
            type="text"
            value={formData.location}
            onChange={e => setFormData({ ...formData, location: e.target.value })}
            placeholder="e.g., North Field, Section B"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green focus:border-transparent"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isLoading} className="flex-1">
            Add Sensor
          </Button>
        </div>
      </form>
    </Modal>
  );
};
