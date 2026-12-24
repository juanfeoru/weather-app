import { useEffect, useState } from 'react';

import { toLocation } from '@/lib/location';
import { searchLocations } from '@/services/geocoding';
import type { LocationSearchState } from '@/types/search';
import type { Location } from '@/types/weather';

const MIN_QUERY_LENGTH = 2;
const DEBOUNCE_MS = 300;

type LocationResult =
  | { key: string; status: 'results'; results: Location[] }
  | { key: string; status: 'empty' }
  | { key: string; status: 'error' };

export function useLocationSearch() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<LocationResult | null>(null);

  const trimmedQuery = query.trim();
  const isActive = trimmedQuery.length >= MIN_QUERY_LENGTH;

  useEffect(() => {
    if (!isActive) return;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      searchLocations(trimmedQuery, controller.signal)
        .then((items) => {
          if (controller.signal.aborted) return;

          const locations = items.map(toLocation);
          setResult(
            locations.length > 0
              ? { key: trimmedQuery, status: 'results', results: locations }
              : { key: trimmedQuery, status: 'empty' },
          );
        })
        .catch(() => {
          if (controller.signal.aborted) return;
          setResult({ key: trimmedQuery, status: 'error' });
        });
    }, DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [trimmedQuery, isActive]);

  const state: LocationSearchState = !isActive
    ? { status: 'idle' }
    : !result || result.key !== trimmedQuery
      ? { status: 'searching' }
      : result.status === 'results'
        ? { status: 'results', results: result.results }
        : { status: result.status };

  const reset = () => {
    setQuery('');
    setResult(null);
  };

  return { query, setQuery, state, reset };
}
