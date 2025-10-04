import React from 'react';

interface WeeklyScoreProps {
  dailyBudget?: number;
}

const WeeklyScore: React.FC<WeeklyScoreProps> = ({ dailyBudget = 75 }) => {
  // Example chart data using dailyBudget
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Your Budget (%)',
        data: [85, 70, 60, 45, 65, 80, dailyBudget],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="card">
      <h2 className="card-header">Weekly Budget Score</h2>
      {/* Render chart here, e.g., using react-chartjs-2 */}
      {/* Placeholder */}
      <p>Your current weekly budget score is {dailyBudget}%</p>
    </div>
  );
};

export default WeeklyScore;
