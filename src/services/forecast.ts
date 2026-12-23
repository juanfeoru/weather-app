import type { ForecastResponse } from '@/types/api';
import { fetchJson } from './http';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export function fetchForecast(
  coordinates: Coordinates,
  signal?: AbortSignal,
): Promise<ForecastResponse> {
  const url = new URL('https://api.open-meteo.com/v1/forecast');

  const params = new URLSearchParams({
    latitude: String(coordinates.latitude),
    longitude: String(coordinates.longitude),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',
    hourly: 'temperature_2m,weather_code',
    daily: 'weather_code,temperature_2m_min,temperature_2m_max',
    timezone: 'auto',
    forecast_days: '7',
    temperature_unit: 'celsius',
    wind_speed_unit: 'kmh',
    precipitation_unit: 'mm',
  });

  url.search = params.toString();

  return fetchJson<ForecastResponse>(url.toString(), signal);
}
