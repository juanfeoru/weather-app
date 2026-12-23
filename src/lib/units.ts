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

export function toTemperatureUnit(celsius: number, unit: TemperatureUnit): number {
  return Math.round(unit === 'celsius' ? celsius : (celsius * 9) / 5 + 32);
}

export function toWindSpeedUnit(kmh: number, unit: WindSpeedUnit): number {
  return Math.round(unit === 'kmh' ? kmh : kmh / 1.609344);
}

export function toPrecipitationUnit(mm: number, unit: PrecipitationUnit): number {
  if (unit === 'mm') return Number(mm.toFixed(1));

  return Number((mm / 25.4).toFixed(1));
}
