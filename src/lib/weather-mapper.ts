import type { ForecastResponse } from '@/types/api';
import type { Location, WeatherData, WeatherView } from '@/types/weather';
import type { Units } from './units';
import { wmoCodeToCondition } from './wmo';
import {
  formatFullDate,
  formatHour,
  formatLocationName,
  formatPrecipitation,
  formatTemperature,
  formatWeekdayLong,
  formatWeekdayShort,
  formatWindSpeed,
} from './format';

export function mapForecastResponse(response: ForecastResponse, location: Location): WeatherData {
  return {
    location: { ...location },
    timezone: response.timezone,
    current: {
      time: response.current.time,
      temperature: response.current.temperature_2m,
      apparentTemperature: response.current.apparent_temperature,
      humidity: response.current.relative_humidity_2m,
      windSpeed: response.current.wind_speed_10m,
      precipitation: response.current.precipitation,
      condition: wmoCodeToCondition(response.current.weather_code),
    },
    daily: response.daily.time.flatMap((date, index) => {
      const weatherCode = response.daily.weather_code[index];
      const maxTemperature = response.daily.temperature_2m_max[index];
      const minTemperature = response.daily.temperature_2m_min[index];

      if (
        weatherCode === undefined ||
        maxTemperature === undefined ||
        minTemperature === undefined
      ) {
        return [];
      }

      return [
        {
          date,
          condition: wmoCodeToCondition(weatherCode),
          maxTemperature,
          minTemperature,
        },
      ];
    }),

    hourly: response.hourly.time.flatMap((time, index) => {
      const weatherCode = response.hourly.weather_code[index];
      const temperature = response.hourly.temperature_2m[index];

      if (weatherCode === undefined || temperature === undefined) {
        return [];
      }

      return [
        {
          time,
          condition: wmoCodeToCondition(weatherCode),
          temperature,
        },
      ];
    }),
  };
}

export function toWeatherView(data: WeatherData, units: Units): WeatherView {
  return {
    current: {
      locationName: formatLocationName(data.location),
      dateLabel: formatFullDate(data.current.time.slice(0, 10)),
      condition: data.current.condition,
      temperatureLabel: formatTemperature(data.current.temperature, units.temperature),
    },

    metrics: {
      feelsLike: formatTemperature(data.current.apparentTemperature, units.temperature),
      humidity: `${data.current.humidity}%`,
      wind: formatWindSpeed(data.current.windSpeed, units.wind),
      precipitation: formatPrecipitation(data.current.precipitation, units.precipitation),
    },

    daily: data.daily.map((day) => ({
      id: day.date,
      shortLabel: formatWeekdayShort(day.date),
      longLabel: formatWeekdayLong(day.date),
      condition: day.condition,
      maxTemperatureLabel: formatTemperature(day.maxTemperature, units.temperature),
      minTemperatureLabel: formatTemperature(day.minTemperature, units.temperature),
    })),

    hourlyByDay: data.hourly
      .filter((hour) => {
        return hour.time.slice(0, 13) >= data.current.time.slice(0, 13);
      })
      .reduce<WeatherView['hourlyByDay']>((acc, hour) => {
        const date = hour.time.slice(0, 10);

        if (!acc[date]) {
          acc[date] = [];
        }

        acc[date].push({
          id: hour.time,
          timeLabel: formatHour(hour.time),
          condition: hour.condition,
          temperatureLabel: formatTemperature(hour.temperature, units.temperature),
        });

        return acc;
      }, createEmptyHourlyByDay(data.daily)),
  };
}

function createEmptyHourlyByDay(daily: WeatherData['daily']): WeatherView['hourlyByDay'] {
  return daily.reduce<WeatherView['hourlyByDay']>((acc, day) => {
    acc[day.date] = [];

    return acc;
  }, {});
}
