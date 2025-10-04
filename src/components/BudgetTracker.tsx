import React, { useState } from 'react';
import { AQIData } from '../types';  // Added for typing

interface Props {
  budget: number;
  onUpdate: (deduction: number) => void;  // Fixed: Defines prop from Dashboard
  aqiData?: AQIData;  // Optional: For ozone, location, timestamp
}

const BudgetTracker: React.FC<Props> = ({ budget, onUpdate, aqiData }) => {
  const [currentBudget, setCurrentBudget] = useState(budget);

  const handleActivityCost = (cost: number) => {
    const newBudget = currentBudget - cost;
    setCurrentBudget(newBudget);
    onUpdate(cost);  // Calls parent's handler
  };

  const progress = (budget / 100) * 100;  // Assuming max 100

  return (
    <div className="card">
      <h2 className="card-header">Daily Budget Tracker</h2>
      <div className="relative pt-1">
        <div className="flex mb-2 items-center justify-between">
          <div>
            <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-teal-600 bg-teal-200">
              Budget: ${currentBudget}
            </span>
          </div>
          <div className="text-right">
            <span className="text-xs font-semibold inline-block text-teal-600">{progress}%</span>
          </div>
        </div>
        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-teal-100">
          <div
            style={{ width: `${progress}%` }}
            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-teal-500"
          ></div>
        </div>
      </div>
      {/* AQI Info - Now typed */}
      {aqiData && (
        <>
          <p className="text-gray-600 text-sm">Ozone: {aqiData.ozone} ppb | {aqiData.location}</p>
          <p className="text-xs text-gray-500 mt-2">Updated: {new Date(aqiData.timestamp).toLocaleTimeString()}</p>
        </>
      )}
      {/* Buttons for activities */}
      <button onClick={() => handleActivityCost(10)} className="btn-primary mt-4 mr-2">
        Indoor Activity ($10)
      </button>
      <button onClick={() => handleActivityCost(25)} className="btn-secondary mt-4">
        Outdoor Activity ($25)
      </button>
    </div>
  );
};

export default BudgetTracker;
