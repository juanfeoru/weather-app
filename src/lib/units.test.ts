import { describe, expect, it } from 'vitest';

import {
  IMPERIAL_UNITS,
  isMetricUnits,
  METRIC_UNITS,
  toPrecipitationUnit,
  toTemperatureUnit,
  toWindSpeedUnit,
} from '@/lib/units';

describe('toTemperatureUnit', () => {
  it('converts 0 °C to 32 °F', () => {
    expect(toTemperatureUnit(0, 'fahrenheit')).toBe(32);
  });

  it('rounds the value when the unit is celsius', () => {
    expect(toTemperatureUnit(21.4, 'celsius')).toBe(21);
  });

  it('converts 100 °C to 212 °F', () => {
    expect(toTemperatureUnit(100, 'fahrenheit')).toBe(212);
  });

  it('converts 37 °C to 99 °F', () => {
    expect(toTemperatureUnit(37, 'fahrenheit')).toBe(99);
  });
});

describe('toWindSpeedUnit', () => {
  it('converts 16 km/h to 10 mph', () => {
    expect(toWindSpeedUnit(16, 'mph')).toBe(10);
  });

  it('rounds 16.6 km/h to 17 km/h', () => {
    expect(toWindSpeedUnit(16.6, 'kmh')).toBe(17);
  });

  it('returns 0 km/h', () => {
    expect(toWindSpeedUnit(0, 'kmh')).toBe(0);
  });
});

describe('toPrecipitationUnit', () => {
  it('converts 25.4 mm to 1 in', () => {
    expect(toPrecipitationUnit(25.4, 'in')).toBe(1);
  });

  it('rounds 12.36 mm to 12.4 mm', () => {
    expect(toPrecipitationUnit(12.36, 'mm')).toBe(12.4);
  });

  it('converts 12.7 mm to 0.5 in', () => {
    expect(toPrecipitationUnit(12.7, 'in')).toBe(0.5);
  });
});

describe('isMetricUnits', () => {
  it('returns true for metric units', () => {
    expect(isMetricUnits(METRIC_UNITS)).toBe(true);
  });

  it('returns false for imperial units', () => {
    expect(isMetricUnits(IMPERIAL_UNITS)).toBe(false);
  });

  it('returns false when units are mixed', () => {
    expect(isMetricUnits({ ...METRIC_UNITS, wind: 'mph' })).toBe(false);
  });
});
