import { useState, useEffect } from 'react';
import { AQIData } from '../types';
import { useUserLocation } from './useUserLocation'; // Fixed: Consistent naming (no space in hook name)
import * as GeoTIFF from 'geotiff';
import proj4 from 'proj4';

// Define TEMPO Sinusoidal projection (EPSG: ??? - custom)
proj4.defs(
  'TEMPO_SIN',
  '+proj=sinu +lon_0=-100 +x_0=0 +y_0=0 +a=6371007.181 +b=6371007.181 +units=m +no_defs'
);
const wgs84 = 'EPSG:4326'; // Standard lat/lon

// Explicit union type for source field
type SourceType = 'TEMPO' | 'OpenAQ' | 'Mock' | 'TEMPO + OpenAQ';

export const useAQIData = () => {
  const { location } = useUserLocation();
  const [data, setData] = useState<AQIData>({
    aqi: 45,
    pm25: 12,
    ozone: 40,
    no2: undefined,
    location: 'San Francisco',
    timestamp: Date.now(),
    source: 'Mock',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!location) return;

    const fetchAQIData = async () => {
      try {
        setLoading(true);

        // --- Step 1: Fetch OpenAQ data ---
        let openaqData: Partial<AQIData> = {};
        const openaqKey = process.env.REACT_APP_OPENAQ_KEY;
        const openaqHeaders: HeadersInit = openaqKey
          ? { Authorization: `Bearer ${openaqKey}` }
          : {};

        const openaqResponse = await fetch(
          `https://api.openaq.org/v2/latest?coordinates=${location.lat},${location.lon}&radius=10000&limit=1`,
          { headers: openaqHeaders }
        );
        const openaqJson = await openaqResponse.json();

        if (openaqJson.results && openaqJson.results.length > 0) {
          const measurements = openaqJson.results[0].measurements;
          const pm25 = measurements.find((m: any) => m.parameter === 'pm25')?.value || 0;
          const aqi =
            measurements.find((m: any) => m.parameter === 'us-epa-aqi')?.value ||
            Math.round(pm25 * 0.5); // Approximate AQI from PM2.5

          openaqData = {
            aqi,
            pm25,
            location: openaqJson.results[0].location || location.city,
          } as Partial<AQIData>;
        } else {
          throw new Error('No OpenAQ data available');
        }

        // --- Step 2: Fetch TEMPO data if in North America and enabled ---
        let tempoOzone = 40; // Default fallback ozone
        let tempoNo2: number | undefined = undefined;
        let finalSource: SourceType = 'OpenAQ';

        const isNorthAmerica =
          location.lat >= 20 &&
          location.lat <= 55 &&
          location.lon >= -170 &&
          location.lon <= -50;

        if (isNorthAmerica && process.env.REACT_APP_USE_TEMPO === 'true') {
          // Example TEMPO GeoTIFF URL (replace with actual daily file URL or local sample)
          const tempoUrl = `https://tempo.si.edu/data/v1/tempo_o3_na_latest.tif`;

          const earthToken = process.env.REACT_APP_EARTHDATA_TOKEN;
          const tempoHeaders: HeadersInit = earthToken
            ? { Authorization: `Bearer ${earthToken}` }
            : {};

          const tempoResponse = await fetch(tempoUrl, { headers: tempoHeaders });
          if (!tempoResponse.ok) {
            console.warn(
              'TEMPO fetch failed:',
              tempoResponse.status,
              tempoResponse.statusText
            );
            if (tempoResponse.status === 401) {
              console.log('Bearer token expired? Regenerate at urs.earthdata.nasa.gov');
            }
          } else {
            // Parse GeoTIFF
            const arrayBuffer = await tempoResponse.arrayBuffer();
            const tiff = await GeoTIFF.fromArrayBuffer(arrayBuffer);
            const image = await tiff.getImage();
            const width = image.getWidth();
            const height = image.getHeight();

            // Example geotransform for North America grid (adjust as needed)
            // [top-left lon, pixel width, 0, top-left lat, 0, pixel height]
            const geoTransform = [-173.0, 0.025, 0, 55.0, 0, -0.025];

            // Convert lat/lon to TEMPO sinusoidal projection coords
            const [x, y] = proj4(wgs84, 'TEMPO_SIN', [location.lon, location.lat]);

            // Calculate pixel column and row
            const col = Math.floor((x - geoTransform[0]) / geoTransform[1]);
            const row = Math.floor((y - geoTransform[3]) / geoTransform[5]);

            if (col >= 0 && col < width && row >= 0 && row < height) {
              const raster = await image.readRasters({
                window: [col, row, col + 1, row + 1],
              });
              const o3Value = raster[0][0]; // O3 band value (Dobson Units)

              // Convert Dobson Units to ppb (approximate conversion)
              tempoOzone = o3Value * 25;
              tempoNo2 = o3Value * 10; // Placeholder for NO2 (adjust if separate band/file)

              finalSource = 'TEMPO + OpenAQ';
            }
          }
        }

        // --- Step 3: Merge and set data (Fixed: Provide defaults for required fields) ---
        setData({
          aqi: openaqData.aqi ?? 0,  // Ensure number (default 0 if undefined)
          pm25: openaqData.pm25 ?? 0,  // Ensure number (default 0 if undefined)
          ozone: tempoOzone,
          no2: tempoNo2,
          location: openaqData.location || location.city,
          timestamp: Date.now(),
          source: finalSource,
        });
      } catch (error) {
        console.error('API fetch failed:', error);
        // Fallback mock data (ensures all required fields)
        setData({
          aqi: 55,
          pm25: 15,
          ozone: 45,
          no2: 25,
          location: location.city,
          timestamp: Date.now(),
          source: 'Mock',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchAQIData();
  }, [location]);

  return { data, loading };
};
