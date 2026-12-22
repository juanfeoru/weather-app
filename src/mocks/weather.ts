import type { DailyForecastDay } from '@/features/daily-forecast/DailyForecast';
import type { HourlyForecastHour } from '@/features/hourly-forecast/HourlyForecast';
import type { WeatherCondition } from '@/types/weather';

export interface CurrentWeatherMock {
  locationName: string;
  dateLabel: string;
  condition: WeatherCondition;
  temperatureLabel: string;
  metrics: {
    feelsLike: string;
    humidity: string;
    wind: string;
    precipitation: string;
  };
}

export const MOCK_CURRENT_WEATHER: CurrentWeatherMock = {
  locationName: 'Berlin, Germany',
  dateLabel: 'Tuesday, Aug 5, 2025',
  condition: 'sunny',
  temperatureLabel: '20°',
  metrics: {
    feelsLike: '18°',
    humidity: '46%',
    wind: '14 km/h',
    precipitation: '0 mm',
  },
};

export const MOCK_DAILY_FORECAST: DailyForecastDay[] = [
  {
    id: '2025-08-05',
    shortLabel: 'Tue',
    longLabel: 'Tuesday',
    condition: 'rain',
    maxTemperatureLabel: '20°',
    minTemperatureLabel: '14°',
  },
  {
    id: '2025-08-06',
    shortLabel: 'Wed',
    longLabel: 'Wednesday',
    condition: 'drizzle',
    maxTemperatureLabel: '21°',
    minTemperatureLabel: '15°',
  },
  {
    id: '2025-08-07',
    shortLabel: 'Thu',
    longLabel: 'Thursday',
    condition: 'sunny',
    maxTemperatureLabel: '24°',
    minTemperatureLabel: '14°',
  },
  {
    id: '2025-08-08',
    shortLabel: 'Fri',
    longLabel: 'Friday',
    condition: 'partly-cloudy',
    maxTemperatureLabel: '25°',
    minTemperatureLabel: '13°',
  },
  {
    id: '2025-08-09',
    shortLabel: 'Sat',
    longLabel: 'Saturday',
    condition: 'storm',
    maxTemperatureLabel: '21°',
    minTemperatureLabel: '15°',
  },
  {
    id: '2025-08-10',
    shortLabel: 'Sun',
    longLabel: 'Sunday',
    condition: 'snow',
    maxTemperatureLabel: '25°',
    minTemperatureLabel: '16°',
  },
  {
    id: '2025-08-11',
    shortLabel: 'Mon',
    longLabel: 'Monday',
    condition: 'fog',
    maxTemperatureLabel: '24°',
    minTemperatureLabel: '15°',
  },
];

export const MOCK_DEFAULT_DAY_ID = '2025-08-05';

const HOUR_LABELS = [
  '12 AM',
  '1 AM',
  '2 AM',
  '3 AM',
  '4 AM',
  '5 AM',
  '6 AM',
  '7 AM',
  '8 AM',
  '9 AM',
  '10 AM',
  '11 AM',
  '12 PM',
  '1 PM',
  '2 PM',
  '3 PM',
  '4 PM',
  '5 PM',
  '6 PM',
  '7 PM',
  '8 PM',
  '9 PM',
  '10 PM',
  '11 PM',
];

function buildFullDay(
  dayId: string,
  periodTemperatures: number[],
  periodConditions: WeatherCondition[],
): HourlyForecastHour[] {
  return HOUR_LABELS.map((label, index) => {
    const periodIndex = Math.floor(index / 4);

    return {
      id: `${dayId}-${index}`,
      timeLabel: label,
      condition: periodConditions[periodIndex % periodConditions.length] ?? 'overcast',
      temperatureLabel: `${periodTemperatures[periodIndex % periodTemperatures.length] ?? 0}°`,
    };
  });
}

const TODAY_HOURS: HourlyForecastHour[] = (
  [
    { timeLabel: '3 PM', condition: 'overcast', temperatureLabel: '20°' },
    { timeLabel: '4 PM', condition: 'partly-cloudy', temperatureLabel: '20°' },
    { timeLabel: '5 PM', condition: 'sunny', temperatureLabel: '20°' },
    { timeLabel: '6 PM', condition: 'overcast', temperatureLabel: '19°' },
    { timeLabel: '7 PM', condition: 'rain', temperatureLabel: '18°' },
    { timeLabel: '8 PM', condition: 'fog', temperatureLabel: '18°' },
    { timeLabel: '9 PM', condition: 'rain', temperatureLabel: '17°' },
    { timeLabel: '10 PM', condition: 'overcast', temperatureLabel: '17°' },
    { timeLabel: '11 PM', condition: 'overcast', temperatureLabel: '16°' },
  ] satisfies Omit<HourlyForecastHour, 'id'>[]
).map((hour, index) => ({ id: `${MOCK_DEFAULT_DAY_ID}-${index}`, ...hour }));

export const MOCK_HOURLY_FORECAST: Record<string, HourlyForecastHour[]> = {
  '2025-08-05': TODAY_HOURS,
  '2025-08-06': buildFullDay(
    '2025-08-06',
    [15, 15, 17, 19, 21, 17],
    ['rain', 'rain', 'overcast', 'overcast', 'drizzle', 'overcast'],
  ),
  '2025-08-07': buildFullDay(
    '2025-08-07',
    [14, 14, 17, 22, 24, 19],
    ['sunny', 'sunny', 'sunny', 'sunny', 'sunny', 'partly-cloudy'],
  ),
  '2025-08-08': buildFullDay(
    '2025-08-08',
    [13, 14, 18, 23, 25, 20],
    ['overcast', 'partly-cloudy', 'partly-cloudy', 'sunny', 'sunny', 'partly-cloudy'],
  ),
  '2025-08-09': buildFullDay(
    '2025-08-09',
    [15, 15, 17, 20, 21, 17],
    ['overcast', 'overcast', 'storm', 'storm', 'rain', 'overcast'],
  ),
  '2025-08-10': buildFullDay(
    '2025-08-10',
    [16, 15, 18, 23, 25, 20],
    ['snow', 'overcast', 'overcast', 'partly-cloudy', 'overcast', 'snow'],
  ),
  '2025-08-11': buildFullDay(
    '2025-08-11',
    [15, 15, 17, 22, 24, 19],
    ['fog', 'fog', 'overcast', 'overcast', 'fog', 'fog'],
  ),
};
