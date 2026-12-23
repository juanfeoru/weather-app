export type WeatherCondition =
  'sunny' | 'partly-cloudy' | 'overcast' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'storm';

export interface Metric {
  label: string;
  value: string;
}

export interface Location {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string;
}

export interface CurrentWeather {
  time: string; // ISO local "2026-12-22T21:15"
  temperature: number; // °C
  apparentTemperature: number; // °C
  humidity: number; // %
  windSpeed: number; // km/h
  precipitation: number; // mm
  condition: WeatherCondition;
}

export interface DailyWeather {
  date: string; // "2026-12-22"
  condition: WeatherCondition;
  maxTemperature: number; // °C
  minTemperature: number; // °C
}

export interface HourlyWeather {
  time: string; // "2026-12-22T21:00"
  condition: WeatherCondition;
  temperature: number; // °C
}

export interface WeatherData {
  location: Location;
  timezone: string;
  current: CurrentWeather;
  daily: DailyWeather[];
  hourly: HourlyWeather[];
}

export interface WeatherView {
  current: {
    locationName: string;
    dateLabel: string;
    condition: WeatherCondition;
    temperatureLabel: string;
  };
  metrics: {
    feelsLike: string;
    humidity: string;
    wind: string;
    precipitation: string;
  };
  daily: {
    id: string;
    shortLabel: string;
    longLabel: string;
    condition: WeatherCondition;
    maxTemperatureLabel: string;
    minTemperatureLabel: string;
  }[];
  hourlyByDay: Record<
    string,
    {
      id: string;
      timeLabel: string;
      condition: WeatherCondition;
      temperatureLabel: string;
    }[]
  >;
}
