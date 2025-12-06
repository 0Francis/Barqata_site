import React from 'react';
import { SensorAlert } from '../../types';
import { clsx } from 'clsx';

interface AlertBannerProps {
  alerts: SensorAlert[];
  onDismiss: (index: number) => void;
  onClearAll?: () => void;
  maxVisible?: number;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({
  alerts,
  onDismiss,
  onClearAll,
  maxVisible = 3
}) => {
  if (alerts.length === 0) return null;

  const visibleAlerts = alerts.slice(0, maxVisible);
  const hiddenCount = alerts.length - maxVisible;

  return (
    <div className="space-y-2 mb-4">
      {visibleAlerts.map((alert, index) => (
        <div
          key={`${alert.sensorId}-${alert.timestamp.getTime()}-${index}`}
          className={clsx(
            'flex items-center justify-between p-3 rounded-lg border animate-pulse',
            alert.type === 'critical' 
              ? 'bg-red-50 border-red-200 text-red-800' 
              : 'bg-yellow-50 border-yellow-200 text-yellow-800'
          )}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">
              {alert.type === 'critical' ? '🚨' : '⚠️'}
            </span>
            <div>
              <p className="font-medium">{alert.sensorName}</p>
              <p className="text-sm opacity-80">{alert.message}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs opacity-60">
              {alert.timestamp.toLocaleTimeString()}
            </span>
            <button
              onClick={() => onDismiss(index)}
              className="p-1 hover:bg-black/10 rounded transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      ))}
      
      {hiddenCount > 0 && (
        <div className="flex items-center justify-between px-3 py-2 bg-gray-100 rounded-lg text-sm text-gray-600">
          <span>+{hiddenCount} more alerts</span>
          {onClearAll && (
            <button
              onClick={onClearAll}
              className="text-barqata-green hover:underline"
            >
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  );
};
