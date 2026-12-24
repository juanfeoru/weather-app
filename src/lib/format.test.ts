import { describe, expect, it } from 'vitest';

import {
  formatFullDate,
  formatHour,
  formatLocationName,
  formatLocationSuggestion,
  formatPrecipitation,
  formatTemperature,
  formatWeekdayLong,
  formatWeekdayShort,
  formatWindSpeed,
} from '@/lib/format';
import type { Location } from '@/types/weather';

const BERLIN: Location = {
  id: 2950159,
  name: 'Berlin',
  latitude: 52.52437,
  longitude: 13.41053,
  country: 'Germany',
  admin1: 'State of Berlin',
};

describe('formatTemperature', () => {
  it('formats and rounds metric temperatures', () => {
    expect(formatTemperature(20, 'celsius')).toBe('20°');
    expect(formatTemperature(21.4, 'celsius')).toBe('21°');
  });

  it('converts and formats temperatures in fahrenheit', () => {
    expect(formatTemperature(20, 'fahrenheit')).toBe('68°');
  });
});

describe('formatWindSpeed', () => {
  it('formats wind speed in km/h', () => {
    expect(formatWindSpeed(16.6, 'kmh')).toBe('17 km/h');
  });

  it('converts and formats wind speed in mph', () => {
    expect(formatWindSpeed(16, 'mph')).toBe('10 mph');
  });
});

describe('formatPrecipitation', () => {
  it('formats precipitation in millimeters with one decimal', () => {
    expect(formatPrecipitation(12.36, 'mm')).toBe('12.4 mm');
  });

  it('converts and formats precipitation in inches', () => {
    expect(formatPrecipitation(12.7, 'in')).toBe('0.5 in');
  });
});

describe('formatLocationName', () => {
  it('appends the country when present', () => {
    expect(formatLocationName(BERLIN)).toBe('Berlin, Germany');
  });

  it('returns only the name when the country is missing', () => {
    expect(formatLocationName({ ...BERLIN, country: undefined })).toBe('Berlin');
  });
});

describe('formatLocationSuggestion', () => {
  it('joins name, region and country', () => {
    expect(formatLocationSuggestion(BERLIN)).toBe('Berlin, State of Berlin, Germany');
  });

  it('skips missing parts', () => {
    expect(formatLocationSuggestion({ id: 1, name: 'Paris', latitude: 0, longitude: 0 })).toBe(
      'Paris',
    );
  });
});

describe('date and hour formatters', () => {
  it('formats the full date in UTC', () => {
    expect(formatFullDate('2026-12-24')).toBe('Thursday, Dec 24, 2026');
  });

  it('formats short and long weekdays', () => {
    expect(formatWeekdayShort('2026-12-24')).toBe('Thu');
    expect(formatWeekdayLong('2026-12-24')).toBe('Thursday');
  });

  it('formats hours in 12-hour format', () => {
    expect(formatHour('2026-12-24T15:30')).toBe('3 PM');
    expect(formatHour('2026-12-24T00:00')).toBe('12 AM');
    expect(formatHour('2026-12-24T12:00')).toBe('12 PM');
  });
});
