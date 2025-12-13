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
    <div 
      className="space-y-2 mb-4" 
      role="alert" 
      aria-live="polite"
      aria-label={`${alerts.length} sensor alert${alerts.length !== 1 ? 's' : ''}`}
    >
      {visibleAlerts.map((alert, index) => (
        <div
          key={`${alert.sensorId}-${alert.timestamp.getTime()}-${index}`}
          className={clsx(
            'flex items-start sm:items-center justify-between p-2.5 sm:p-3 rounded-lg border',
            alert.type === 'critical' 
              ? 'bg-red-50 border-red-200 text-red-800' 
              : 'bg-yellow-50 border-yellow-200 text-yellow-800'
          )}
        >
          <div className="flex items-start sm:items-center gap-2 sm:gap-3 flex-1 min-w-0">
            <span className="text-lg sm:text-xl flex-shrink-0" aria-hidden="true">
              {alert.type === 'critical' ? '🚨' : '⚠️'}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-sm sm:text-base truncate">{alert.sensorName}</p>
              <p className="text-xs sm:text-sm opacity-80 line-clamp-2">{alert.message}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0 ml-2">
            <span className="text-[10px] sm:text-xs opacity-60 hidden xs:inline">
              {alert.timestamp.toLocaleTimeString()}
            </span>
            <button
              onClick={() => onDismiss(index)}
              className="p-1.5 sm:p-1 hover:bg-black/10 rounded transition-colors min-w-[28px] min-h-[28px] flex items-center justify-center"
              aria-label={`Dismiss ${alert.sensorName} alert`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      ))}
      
      {hiddenCount > 0 && (
        <div className="flex items-center justify-between px-2.5 sm:px-3 py-2 bg-gray-100 rounded-lg text-xs sm:text-sm text-gray-600">
          <span>+{hiddenCount} more alert{hiddenCount !== 1 ? 's' : ''}</span>
          {onClearAll && (
            <button
              onClick={onClearAll}
              className="text-barqata-green hover:underline font-medium px-2 py-1 min-h-[32px] flex items-center"
              aria-label="Clear all alerts"
            >
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  );
};
