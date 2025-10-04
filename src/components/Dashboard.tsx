import React, { useState } from 'react';
import ActivityPlanner from './ActivityPlanner';
import BudgetTracker from './BudgetTracker';
import AQIMap from './AQIMap';
import WeeklyScore from './WeeklyScore';
import AlertSystem from './AlertSystem';
import { useAQIData } from '../hooks/useAQIData';
import { useUserLocation } from '../hooks/useUserLocation';
import { AQIData } from '../types';

interface DashboardProps {
  onBudgetUpdate?: (deduction: number) => void;
  currentBudget: number;
  aqiData: AQIData;
}

const Dashboard: React.FC<DashboardProps> = ({ onBudgetUpdate, currentBudget, aqiData }) => {
  const { location } = useUserLocation();
  const [dailyBudget, setDailyBudget] = useState<number>(currentBudget);
  const [activities, setActivities] = useState<any[]>([]);

  const handleBudgetUpdate = (deduction: number) => {
    const newBudget = dailyBudget - deduction;
    setDailyBudget(newBudget);
    onBudgetUpdate?.(deduction);
  };

  if (!location) return <div>Loading location...</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <WeeklyScore dailyBudget={dailyBudget} />
      <BudgetTracker budget={dailyBudget} onUpdate={handleBudgetUpdate} />
      <ActivityPlanner aqiData={aqiData} location={location} onActivitySelect={setActivities} />
      <AQIMap location={location} aqiData={aqiData} />
      <AlertSystem aqiData={aqiData} budget={dailyBudget} />
    </div>
  );
};

export default Dashboard;
