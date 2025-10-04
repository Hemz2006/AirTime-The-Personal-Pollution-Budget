import React, { Dispatch, SetStateAction } from 'react';
import { LocationData, AQIData, Activity } from '../types';  // Import types
import { useAQIData } from '../hooks/useAQIData';  // Optional: Can use hook internally if needed, but using props here

interface ActivityPlannerProps {
  aqiData: AQIData;  // Required AQI data for filtering
  location: LocationData;
  onActivitySelect?: Dispatch<SetStateAction<any[]>>;  // Optional callback for selected activities
}

const ActivityPlanner: React.FC<ActivityPlannerProps> = ({ 
  aqiData, 
  location, 
  onActivitySelect 
}) => {
  // Sample activities with all required properties (update with your data source, e.g., from API or state)
  const activities: Activity[] = [
    {
      id: 'outdoor-run',
      name: 'Outdoor Running',
      description: 'Run outside in fresh air',
      cost: 0,
      indoor: false,
      outdoor: true,
      minAQI: 0,
      maxAQI: 50,
      type: 'outdoor',
      duration: 30,
      aqiThreshold: 50,
    },
    {
      id: 'hiking',
      name: 'Hiking',
      description: 'Explore nature trails',
      cost: 5,
      indoor: false,
      outdoor: true,
      minAQI: 0,
      maxAQI: 60,
      type: 'outdoor',
      duration: 60,
      aqiThreshold: 60,
    },
    {
      id: 'walking',
      name: 'Brisk Walking',
      description: 'Casual walk around the neighborhood',
      cost: 0,
      indoor: false,
      outdoor: true,
      minAQI: 0,
      maxAQI: 100,
      type: 'outdoor',
      duration: 20,
      aqiThreshold: 100,
    },
    {
      id: 'yoga',
      name: 'Yoga Session',
      description: 'Indoor yoga for relaxation',
      cost: 10,
      indoor: true,
      outdoor: false,
      minAQI: 0,
      maxAQI: 150,
      type: 'indoor',
      duration: 45,
      aqiThreshold: 150,
    },
    {
      id: 'reading',
      name: 'Reading',
      description: 'Read a book indoors',
      cost: 0,
      indoor: true,
      outdoor: false,
      minAQI: 0,
      maxAQI: 200,
      type: 'indoor',
      duration: 60,
      aqiThreshold: 200,
    },
    {
      id: 'virtual-class',
      name: 'Online Fitness Class',
      description: 'Join a virtual workout',
      cost: 15,
      indoor: true,
      outdoor: false,
      minAQI: 0,
      maxAQI: 150,
      type: 'indoor',
      duration: 30,
      aqiThreshold: 150,
    },
  ];

  // Filter activities based on passed aqiData
  const recommendedActivities = activities.filter(
    (activity) => aqiData.aqi >= activity.minAQI && aqiData.aqi <= activity.maxAQI
  );

  // Handle activity selection (if callback provided)
  const handleSelect = (activity: Activity) => {
    if (onActivitySelect) {
      onActivitySelect((prev: any[]) => [...prev, activity]);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Recommended Activities</h2>
      <p className="text-gray-600 mb-4">
        Current AQI: {aqiData.aqi} in {aqiData.location} | Source: {aqiData.source || 'Unknown'}
      </p>
      {recommendedActivities.length > 0 ? (
        <ul className="space-y-4">
          {recommendedActivities.map((activity) => (
            <li 
              key={activity.id} 
              className="border p-4 rounded-lg cursor-pointer hover:bg-gray-50" 
              onClick={() => handleSelect(activity)}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold">{activity.name}</h3>
                <span
                  className={
                    activity.type === 'outdoor'
                      ? 'bg-green-200 text-green-800 px-2 py-1 rounded text-sm'
                      : activity.type === 'indoor'
                      ? 'bg-blue-200 text-blue-800 px-2 py-1 rounded text-sm'
                      : 'bg-gray-200 text-gray-800 px-2 py-1 rounded text-sm'
                  }
                >
                  {activity.type}
                </span>
              </div>
              <p className="text-gray-600 mb-2">{activity.description}</p>
              <p className="text-sm text-gray-500">
                Cost: ${activity.cost} | Duration: {activity.duration} min | Safe up to AQI {activity.aqiThreshold}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No suitable activities for current AQI. Consider indoor options.</p>
      )}
    </div>
  );
};

export default ActivityPlanner;
