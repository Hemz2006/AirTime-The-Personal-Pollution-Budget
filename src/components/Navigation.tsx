import React from 'react';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-4 shadow-lg fixed w-full top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">🛡️ AirTime</h1>
        <ul className="flex space-x-6">
          <li><a href="#dashboard" className="hover:underline">Dashboard</a></li>
          <li><a href="#planner" className="hover:underline">Planner</a></li>
          <li><a href="#map" className="hover:underline">Map</a></li>
          <li><a href="#score" className="hover:underline">Score</a></li>
          <li><a href="#alerts" className="hover:underline">Alerts</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;