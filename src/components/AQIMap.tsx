import React from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import { LatLngExpression } from 'leaflet';
import { AQIData } from '../types';  // Import for aqiData prop

interface AQIMapProps {
  location: { lat: number; lon: number; city?: string };  // city optional to match usage
  defaultZoom?: number;  // Fixed: Made optional (was required)
  aqiData?: AQIData;     // Optional AQI data prop
}

const AQIMap: React.FC<AQIMapProps> = ({ location, defaultZoom = 12, aqiData }) => {  // Default to 12 if not provided
  // Define center as LatLngExpression type
  const center: LatLngExpression = [location.lat, location.lon];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-96">
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        AQI Hotspots Map (Current AQI: {aqiData?.aqi || 'Loading...'} in {location.city || 'Your Location'})
      </h2>
      <MapContainer center={center} zoom={defaultZoom} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {/* Add markers or other map layers here, e.g., based on aqiData */}
        {/* Example: Add a marker for current location */}
        {/* <Marker position={center} /> */}
      </MapContainer>
    </div>
  );
};

export default AQIMap;
