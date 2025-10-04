import React, { useState, useEffect } from 'react';
import { Alert } from '../types';  // Import Alert type
import { AQIData } from '../types';  // Added import

interface AlertSystemProps {
  aqiData: AQIData;  // Required AQI data
  budget?: number;   // Optional budget for cost-related alerts
}

const AlertSystem: React.FC<AlertSystemProps> = ({ aqiData, budget }) => {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const newAlerts: Alert[] = [];

    if (aqiData.aqi > 100) {
      newAlerts.push({
        type: 'warning',
        message: 'Moderate air quality. Limit outdoor activities.',
      });
    }

    if (aqiData.aqi > 150) {
      newAlerts.push({
        type: 'danger',
        message: 'Unhealthy air quality. Stay indoors.',
      });
    }

    if (aqiData.ozone > 60) {
      newAlerts.push({
        type: 'warning',
        message: 'High ozone levels detected. Avoid prolonged outdoor exposure.',
      });
    }

    if (aqiData.no2 && aqiData.no2 > 50) {
      newAlerts.push({
        type: 'danger',
        message: 'Elevated NO2 levels. Sensitive groups should limit activity.',
      });
    }

    // Budget-related alert (if budget is provided)
    if (budget && budget < 10) {
      newAlerts.push({
        type: 'warning',
        message: `Low budget remaining: $${budget}. Consider free activities.`,
      });
    }

    setAlerts(newAlerts);
  }, [aqiData, budget]);

  if (alerts.length === 0) {
    return null;  // No alerts
  }

  return (
    <div className="fixed top-4 right-4 space-y-2 z-50">
      {alerts.map((alert, index) => (
        <div
          key={index}
          className={`p-4 rounded-lg shadow-lg max-w-sm ${
            alert.type === 'info'
              ? 'bg-blue-100 text-blue-800 border-blue-300'
              : alert.type === 'warning'
              ? 'bg-yellow-100 text-yellow-800 border-yellow-300'
              : 'bg-red-100 text-red-800 border-red-300'
          } border`}
        >
          <p className="font-semibold">{alert.type.toUpperCase()}</p>
          <p>{alert.message}</p>
        </div>
      ))}
    </div>
  );
};

export default AlertSystem;
