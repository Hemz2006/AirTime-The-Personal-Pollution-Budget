import { useState, useEffect } from 'react';

export const useUserLocation = () => {
  const [location, setLocation] = useState<{ lat: number; lon: number; city: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      setLoading(false);
      return;
    }

    const handleSuccess = (position: GeolocationPosition) => {
      const { latitude, longitude } = position.coords;
      setLocation({ lat: latitude, lon: longitude, city: 'San Francisco' }); // Mock city
      setLoading(false);
    };

    const handleError = (err: GeolocationPositionError) => {
      setError(err.message);
      setLoading(false);
      setLocation({ lat: 37.7749, lon: -122.4194, city: 'San Francisco' }); // Fallback
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError);
  }, []);

  return { location, error, loading };
};
