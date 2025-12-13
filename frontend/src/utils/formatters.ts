/**
 * Utility functions for consistent numerical formatting across the platform.
 * All decimal values are limited to 2 decimal places as per system requirements.
 */

/**
 * Format a number to 2 decimal places
 */
export function formatDecimal(value: number | null | undefined, decimals: number = 2): string {
  if (value === null || value === undefined || isNaN(value)) {
    return '--';
  }
  return value.toFixed(decimals);
}

/**
 * Format a percentage value (0-100) to 2 decimal places with % suffix
 */
export function formatPercent(value: number | null | undefined): string {
  if (value === null || value === undefined || isNaN(value)) {
    return '--';
  }
  return `${value.toFixed(2)}%`;
}

/**
 * Format temperature with unit
 */
export function formatTemperature(
  value: number | null | undefined, 
  unit: 'celsius' | 'fahrenheit' = 'celsius'
): string {
  if (value === null || value === undefined || isNaN(value)) {
    return '--';
  }
  
  if (unit === 'fahrenheit') {
    const fahrenheit = (value * 9/5) + 32;
    return `${fahrenheit.toFixed(2)}°F`;
  }
  
  return `${value.toFixed(2)}°C`;
}

/**
 * Format energy value in kWh
 */
export function formatEnergy(value: number | null | undefined): string {
  if (value === null || value === undefined || isNaN(value)) {
    return '--';
  }
  return `${value.toFixed(2)} kWh`;
}

/**
 * Format currency (KES)
 */
export function formatCurrency(value: number | null | undefined): string {
  if (value === null || value === undefined || isNaN(value)) {
    return '--';
  }
  return `KSh ${value.toFixed(2)}`;
}

/**
 * Format battery level (0-100)
 */
export function formatBattery(value: number | null | undefined): string {
  if (value === null || value === undefined || isNaN(value)) {
    return '--';
  }
  return `${Math.round(value)}%`;
}

/**
 * Format sensor reading based on type
 */
export function formatSensorReading(
  value: number | null | undefined,
  type: 'temperature' | 'humidity' | 'soilMoisture' | 'pH' | 'battery'
): string {
  if (value === null || value === undefined || isNaN(value)) {
    return '--';
  }

  switch (type) {
    case 'temperature':
      return `${value.toFixed(2)}°C`;
    case 'humidity':
    case 'soilMoisture':
      return `${value.toFixed(2)}%`;
    case 'pH':
      return value.toFixed(2);
    case 'battery':
      return `${Math.round(value)}%`;
    default:
      return value.toFixed(2);
  }
}

/**
 * Round a number to specified decimal places (for storage/calculation)
 */
export function roundToDecimal(value: number, decimals: number = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/**
 * Format weight in kg
 */
export function formatWeight(value: number | null | undefined): string {
  if (value === null || value === undefined || isNaN(value)) {
    return '--';
  }
  return `${value.toFixed(2)} kg`;
}

/**
 * Format area in acres
 */
export function formatArea(value: number | null | undefined): string {
  if (value === null || value === undefined || isNaN(value)) {
    return '--';
  }
  return `${value.toFixed(2)} acres`;
}
