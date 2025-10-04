import { useMemo } from 'react';
import { Activity } from '../types';  // Fixed: Removed ActivityType
import { useAQIData } from './useAQIData';  // Assuming this hook exists

export const useActivityCalculator = () => {
  const { data: aqiData } = useAQIData();

  const activities: Activity[] = useMemo(() => [
    {
      id: 'outdoor-run',  // String ID (fixed type mismatch)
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
      id: 'hiking',  // String ID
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
      id: 'walking',  // String ID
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
      id: 'yoga',  // String ID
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
      id: 'reading',  // String ID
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
      id: 'virtual-class',  // String ID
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
  ], []);

  const recommendedActivities = useMemo(() => {
    return activities.filter(
      (activity) => aqiData.aqi >= activity.minAQI && aqiData.aqi <= activity.maxAQI
    );
  }, [activities, aqiData.aqi]);

  const totalCost = useMemo(() => {
    return recommendedActivities.reduce((sum, activity) => sum + activity.cost, 0);
  }, [recommendedActivities]);

  return {
    activities,
    recommendedActivities,
    totalCost,
    aqiData,
  };
};
