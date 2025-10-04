export interface AQIData {
  aqi: number;
  pm25: number;
  ozone: number;
  no2?: number;  // Optional: From TEMPO (ppb)
  location: string;
  timestamp: string | number;
  source?: 'TEMPO' | 'OpenAQ' | 'Mock' | 'TEMPO + OpenAQ';  // Union type for source
}

export interface Activity {
  id: string;  // Changed to string to match usage in hooks/components
  name: string;
  description: string;
  cost: number;
  indoor: boolean;
  outdoor: boolean;
  minAQI: number;
  maxAQI: number;
  type: 'indoor' | 'outdoor';  // Added to fix property access errors
  duration: number;            // Added (in minutes)
  aqiThreshold: number;        // Added (max safe AQI for this activity)
}

export interface LocationData {
  lat: number;
  lon: number;
  city: string;
}

export interface Alert {
  type: 'info' | 'warning' | 'danger';
  message: string;
}
