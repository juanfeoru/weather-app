export type WeatherCondition =
  'sunny' | 'partly-cloudy' | 'overcast' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'storm';

export interface CurrentConditions {
  locationName: string;
  dateLabel: string;
  temperature: number;
  condition: WeatherCondition;
}

export interface Metric {
  label: string;
  value: string;
}

export interface DailyForecastItem {
  id: string;
  dayLabel: string;
  condition: WeatherCondition;
  high: number;
  low: number;
}

export interface HourlyForecastItem {
  id: string;
  timeLabel: string;
  condition: WeatherCondition;
  temperature: number;
}
