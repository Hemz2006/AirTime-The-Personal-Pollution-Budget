import React, { useState } from 'react';
import AQIMap from './components/AQIMap';
import WeeklyScore from './components/WeeklyScore';
import AlertSystem from './components/AlertSystem';
import Dashboard from './components/Dashboard';
import { useAQIData } from './hooks/useAQIData';
import { useUserLocation } from './hooks/useUserLocation';
import { AQIData } from './types';
import './App.css';

const App: React.FC = () => {
  const { data: aqiData, loading: aqiLoading } = useAQIData();
  const { location, error: locationError } = useUserLocation();
  const [dailyBudget, setDailyBudget] = useState<number>(100);
  const [weeklyScore, setWeeklyScore] = useState<number>(75); // Mock

  const handleBudgetUpdate = (deduction: number) => {
    setDailyBudget(prev => prev - deduction);
  };

  if (aqiLoading || !location) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <Dashboard
        onBudgetUpdate={handleBudgetUpdate}
        currentBudget={dailyBudget}
        aqiData={aqiData as AQIData}
      />
      <WeeklyScore dailyBudget={dailyBudget} />
      <AQIMap location={location} aqiData={aqiData as AQIData} />
      <AlertSystem aqiData={aqiData as AQIData} budget={dailyBudget} />
    </div>
  );
};

export default App;
