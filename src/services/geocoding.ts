import type { GeocodingResponse, GeocodingResult } from '@/types/api';
import { fetchJson } from './http';

export async function searchLocations(
  query: string,
  signal?: AbortSignal,
): Promise<GeocodingResult[]> {
  const queryTrimmed = query.trim();

  if (queryTrimmed === '') {
    return [];
  }

  const url = new URL('https://geocoding-api.open-meteo.com/v1/search');

  url.searchParams.set('name', queryTrimmed);
  url.searchParams.set('count', '5');
  url.searchParams.set('language', 'en');
  url.searchParams.set('format', 'json');

  const data = await fetchJson<GeocodingResponse>(url.toString(), signal);

  return data.results ?? [];
}
