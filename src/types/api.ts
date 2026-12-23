export interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  country_code?: string;
  admin1?: string;
  timezone?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface ForecastResponse {
  utc_offset_seconds: number;
  timezone: string;
  current: {
    time: string; // "2026-12-22T21:15"
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  hourly: {
    time: string[]; // "2026-12-22T00:00", ...
    temperature_2m: number[];
    weather_code: number[];
  };
  daily: {
    time: string[]; // "2026-12-22", ...
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
}
