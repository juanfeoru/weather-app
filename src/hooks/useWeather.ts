import { mapForecastResponse } from '@/lib/weather-mapper';
import { fetchForecast } from '@/services/forecast';
import type { Location, WeatherData } from '@/types/weather';
import { useEffect, useState } from 'react';

export type WeatherState =
  { status: 'loading' } | { status: 'success'; data: WeatherData } | { status: 'error' };

type WeatherResult =
  { key: string; status: 'success'; data: WeatherData } | { key: string; status: 'error' };

export function useWeather(location: Location) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<WeatherResult | null>(null);

  const requestKey = `${location.id}:${location.latitude},${location.longitude}:${attempt}`;

  useEffect(() => {
    const controller = new AbortController();

    fetchForecast(
      {
        latitude: location.latitude,
        longitude: location.longitude,
      },
      controller.signal,
    )
      .then((response) => {
        if (controller.signal.aborted) return;

        const data = mapForecastResponse(response, location);

        setResult({
          key: requestKey,
          status: 'success',
          data,
        });
      })
      .catch(() => {
        if (controller.signal.aborted) return;

        setResult({
          key: requestKey,
          status: 'error',
        });
      });

    return () => {
      controller.abort();
    };
  }, [location, requestKey]);

  const state: WeatherState =
    !result || result.key !== requestKey
      ? { status: 'loading' }
      : result.status === 'success'
        ? { status: 'success', data: result.data }
        : { status: 'error' };

  const retry = () => setAttempt((current) => current + 1);

  return { state, retry };
}
