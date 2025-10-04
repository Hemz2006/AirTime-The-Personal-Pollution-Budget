import { SAFE_DAILY_LIMIT } from './constants';

export const calculateExposure = (aqi: number, duration: number, multiplier: number): number => {
  return (aqi / 100) * duration * multiplier;
};

export const calculateDeduction = (exposure: number, currentBudget: number): number => {
  const deduction = (exposure / SAFE_DAILY_LIMIT) * 100;
  return Math.min(deduction, currentBudget);
};

export const getRecommendation = (currentAQI: number, altAQI: number): string => {
  const savings = Math.round(((currentAQI - altAQI) / currentAQI) * 100);
  return `Saves ${savings}% of your budget! 🌟`;
};
