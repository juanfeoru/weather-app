import type { Location } from '@/types/weather';
import {
  toTemperatureUnit,
  toWindSpeedUnit,
  toPrecipitationUnit,
  type PrecipitationUnit,
  type TemperatureUnit,
  type WindSpeedUnit,
} from './units';

export function formatTemperature(celsius: number, unit: TemperatureUnit): string {
  const temperature = toTemperatureUnit(celsius, unit);

  return `${temperature}°`;
}

export function formatWindSpeed(kmh: number, unit: WindSpeedUnit): string {
  const windSpeed = toWindSpeedUnit(kmh, unit);

  return unit === 'kmh' ? `${windSpeed} km/h` : `${windSpeed} mph`;
}

export function formatPrecipitation(mm: number, unit: PrecipitationUnit): string {
  const precipitation = toPrecipitationUnit(mm, unit);

  return unit === 'mm' ? `${precipitation} mm` : `${precipitation} in`;
}

export function formatLocationName(location: Location): string {
  return location.country ? `${location.name}, ${location.country}` : location.name;
}

export function formatLocationSuggestion(location: Location): string {
  return [location.name, location.admin1, location.country].filter(Boolean).join(', ');
}

const fullDateFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

const weekdayShortFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  timeZone: 'UTC',
});

const weekdayLongFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  timeZone: 'UTC',
});

const hourFormatter = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  hour12: true,
  timeZone: 'UTC',
});

export function formatFullDate(localDate: string): string {
  const date = new Date(`${localDate}T00:00:00Z`);

  return fullDateFormatter.format(date);
}

export function formatWeekdayShort(localDate: string): string {
  const date = new Date(`${localDate}T00:00:00Z`);

  return weekdayShortFormatter.format(date);
}

export function formatWeekdayLong(localDate: string): string {
  const date = new Date(`${localDate}T00:00:00Z`);

  return weekdayLongFormatter.format(date);
}

export function formatHour(localDateTime: string): string {
  const date = new Date(`${localDateTime}Z`);

  return hourFormatter.format(date);
}
