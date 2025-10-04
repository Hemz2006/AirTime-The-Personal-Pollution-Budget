import { AQI_COLORS } from './constants';

export const formatAQI = (aqi: number): string => {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
  return 'Unhealthy';
};

export const getAQIColor = (aqi: number): string => {
  if (aqi <= 50) return AQI_COLORS.good;
  if (aqi <= 100) return AQI_COLORS.moderate;
  if (aqi <= 150) return AQI_COLORS.unhealthy;
  return AQI_COLORS.veryUnhealthy;
};

export const formatTime = (time: string): string => {
  return new Date(`2023-01-01T${time}:00`).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

export const formatPercentage = (value: number): string => `${Math.round(value)}%`;
