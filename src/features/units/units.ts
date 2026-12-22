export type TemperatureUnit = 'celsius' | 'fahrenheit';
export type WindSpeedUnit = 'kmh' | 'mph';
export type PrecipitationUnit = 'mm' | 'in';

export interface Units {
  temperature: TemperatureUnit;
  wind: WindSpeedUnit;
  precipitation: PrecipitationUnit;
}

export const METRIC_UNITS: Units = {
  temperature: 'celsius',
  wind: 'kmh',
  precipitation: 'mm',
};

export const IMPERIAL_UNITS: Units = {
  temperature: 'fahrenheit',
  wind: 'mph',
  precipitation: 'in',
};

export function isMetricUnits(units: Units): boolean {
  return (
    units.temperature === METRIC_UNITS.temperature &&
    units.wind === METRIC_UNITS.wind &&
    units.precipitation === METRIC_UNITS.precipitation
  );
}
