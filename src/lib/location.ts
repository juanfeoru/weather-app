import type { GeocodingResult } from '@/types/api';
import type { Location } from '@/types/weather';

export const DEFAULT_LOCATION: Location = {
  id: 2950159,
  name: 'Berlin',
  latitude: 52.52437,
  longitude: 13.41053,
  country: 'Germany',
  admin1: 'State of Berlin',
};

export function toLocation(result: GeocodingResult): Location {
  return {
    id: result.id,
    name: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
    country: result.country,
    admin1: result.admin1,
  };
}
