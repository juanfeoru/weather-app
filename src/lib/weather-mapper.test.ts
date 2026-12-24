import { describe, expect, it } from 'vitest';

import { IMPERIAL_UNITS, METRIC_UNITS } from '@/lib/units';
import { mapForecastResponse, toWeatherView } from '@/lib/weather-mapper';
import type { ForecastResponse } from '@/types/api';
import type { Location } from '@/types/weather';

const LOCATION: Location = {
  id: 1,
  name: 'Testville',
  latitude: 10,
  longitude: 20,
  country: 'Testland',
};

const RESPONSE: ForecastResponse = {
  utc_offset_seconds: 0,
  timezone: 'Europe/Berlin',
  current: {
    time: '2026-12-24T10:30',
    temperature_2m: 5.4,
    relative_humidity_2m: 80,
    apparent_temperature: 3.2,
    precipitation: 12.7,
    weather_code: 61,
    wind_speed_10m: 16,
  },
  daily: {
    time: ['2026-12-24', '2026-12-25'],
    weather_code: [61, 0],
    temperature_2m_max: [8, 10],
    temperature_2m_min: [2, -1],
  },
  hourly: {
    time: [
      '2026-12-24T08:00',
      '2026-12-24T09:00',
      '2026-12-24T10:00',
      '2026-12-24T11:00',
      '2026-12-25T00:00',
    ],
    temperature_2m: [-1, 0, 5, 6, -2],
    weather_code: [3, 3, 61, 2, 0],
  },
};

describe('mapForecastResponse', () => {
  it('maps current, daily and hourly data', () => {
    const data = mapForecastResponse(RESPONSE, LOCATION);

    expect(data.location).toEqual(LOCATION);
    expect(data.timezone).toBe('Europe/Berlin');
    expect(data.current).toEqual({
      time: '2026-12-24T10:30',
      temperature: 5.4,
      apparentTemperature: 3.2,
      humidity: 80,
      windSpeed: 16,
      precipitation: 12.7,
      condition: 'rain',
    });
    expect(data.daily).toEqual([
      { date: '2026-12-24', condition: 'rain', maxTemperature: 8, minTemperature: 2 },
      { date: '2026-12-25', condition: 'sunny', maxTemperature: 10, minTemperature: -1 },
    ]);
    expect(data.hourly).toHaveLength(5);
    expect(data.hourly[2]).toEqual({
      time: '2026-12-24T10:00',
      condition: 'rain',
      temperature: 5,
    });
  });

  it('skips daily and hourly entries with missing values', () => {
    const incomplete: ForecastResponse = {
      ...RESPONSE,
      daily: {
        ...RESPONSE.daily,
        time: ['2026-12-24', '2026-12-25', '2026-12-26'],
      },
      hourly: {
        ...RESPONSE.hourly,
        time: ['2026-12-24T10:00', '2026-12-24T11:00'],
        temperature_2m: [5],
      },
    };

    const data = mapForecastResponse(incomplete, LOCATION);

    expect(data.daily).toHaveLength(2);
    expect(data.hourly).toHaveLength(1);
  });
});

describe('toWeatherView', () => {
  const data = mapForecastResponse(RESPONSE, LOCATION);

  it('formats the metric view', () => {
    const view = toWeatherView(data, METRIC_UNITS);

    expect(view.current).toEqual({
      locationName: 'Testville, Testland',
      dateLabel: 'Thursday, Dec 24, 2026',
      condition: 'rain',
      temperatureLabel: '5°',
    });
    expect(view.metrics).toEqual({
      feelsLike: '3°',
      humidity: '80%',
      wind: '16 km/h',
      precipitation: '12.7 mm',
    });
    expect(view.daily[0]).toEqual({
      id: '2026-12-24',
      shortLabel: 'Thu',
      longLabel: 'Thursday',
      condition: 'rain',
      maxTemperatureLabel: '8°',
      minTemperatureLabel: '2°',
    });
  });

  it('converts the view to imperial units', () => {
    const view = toWeatherView(data, IMPERIAL_UNITS);

    expect(view.current.temperatureLabel).toBe('42°');
    expect(view.metrics).toEqual({
      feelsLike: '38°',
      humidity: '80%',
      wind: '10 mph',
      precipitation: '0.5 in',
    });
    expect(view.daily[0]?.maxTemperatureLabel).toBe('46°');
    expect(view.daily[0]?.minTemperatureLabel).toBe('36°');
    expect(view.hourlyByDay['2026-12-24']?.[0]?.temperatureLabel).toBe('41°');
  });

  it('starts today at the current hour and keeps future days complete', () => {
    const view = toWeatherView(data, METRIC_UNITS);

    expect(view.hourlyByDay['2026-12-24']).toEqual([
      {
        id: '2026-12-24T10:00',
        timeLabel: '10 AM',
        condition: 'rain',
        temperatureLabel: '5°',
      },
      {
        id: '2026-12-24T11:00',
        timeLabel: '11 AM',
        condition: 'partly-cloudy',
        temperatureLabel: '6°',
      },
    ]);
    expect(view.hourlyByDay['2026-12-25']).toEqual([
      {
        id: '2026-12-25T00:00',
        timeLabel: '12 AM',
        condition: 'sunny',
        temperatureLabel: '-2°',
      },
    ]);
  });
});
