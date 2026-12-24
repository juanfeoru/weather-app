import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useWeather } from '@/hooks/useWeather';
import { fetchForecast } from '@/services/forecast';
import type { ForecastResponse } from '@/types/api';
import type { Location } from '@/types/weather';

vi.mock('@/services/forecast', () => ({
  fetchForecast: vi.fn(),
}));

const fetchForecastMock = vi.mocked(fetchForecast);

const LOCATION: Location = {
  id: 1,
  name: 'Berlin',
  latitude: 52.52,
  longitude: 13.41,
};

const OTHER_LOCATION: Location = {
  id: 2,
  name: 'Paris',
  latitude: 48.85,
  longitude: 2.35,
};

const RESPONSE: ForecastResponse = {
  utc_offset_seconds: 0,
  timezone: 'Europe/Berlin',
  current: {
    time: '2026-12-24T10:30',
    temperature_2m: 5,
    relative_humidity_2m: 80,
    apparent_temperature: 3,
    precipitation: 0,
    weather_code: 0,
    wind_speed_10m: 10,
  },
  daily: {
    time: [],
    weather_code: [],
    temperature_2m_max: [],
    temperature_2m_min: [],
  },
  hourly: {
    time: [],
    temperature_2m: [],
    weather_code: [],
  },
};

describe('useWeather', () => {
  beforeEach(() => {
    fetchForecastMock.mockReset();
  });

  it('starts loading and exposes the mapped data on success', async () => {
    fetchForecastMock.mockResolvedValue(RESPONSE);
    const { result } = renderHook(() => useWeather(LOCATION));

    expect(result.current.state).toEqual({ status: 'loading' });

    await waitFor(() => expect(result.current.state.status).toBe('success'));

    const state = result.current.state;
    if (state.status !== 'success') throw new Error('Expected a success state');

    expect(state.data.timezone).toBe('Europe/Berlin');
    expect(state.data.location).toEqual(LOCATION);
    expect(fetchForecastMock).toHaveBeenCalledWith(
      { latitude: 52.52, longitude: 13.41 },
      expect.any(AbortSignal),
    );
  });

  it('exposes an error when the request fails', async () => {
    fetchForecastMock.mockRejectedValue(new Error('Network error'));
    const { result } = renderHook(() => useWeather(LOCATION));

    await waitFor(() => expect(result.current.state).toEqual({ status: 'error' }));
  });

  it('fetches again after retry', async () => {
    fetchForecastMock
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce(RESPONSE);
    const { result } = renderHook(() => useWeather(LOCATION));

    await waitFor(() => expect(result.current.state.status).toBe('error'));

    act(() => {
      result.current.retry();
    });

    await waitFor(() => expect(result.current.state.status).toBe('success'));
    expect(fetchForecastMock).toHaveBeenCalledTimes(2);
  });

  it('aborts the previous request when the location changes', () => {
    fetchForecastMock.mockImplementation(() => new Promise<ForecastResponse>(() => undefined));

    const { result, rerender, unmount } = renderHook(({ location }) => useWeather(location), {
      initialProps: { location: LOCATION },
    });

    const firstSignal = fetchForecastMock.mock.calls[0]?.[1];
    expect(firstSignal?.aborted).toBe(false);

    rerender({ location: OTHER_LOCATION });

    expect(firstSignal?.aborted).toBe(true);
    expect(result.current.state).toEqual({ status: 'loading' });
    expect(fetchForecastMock).toHaveBeenCalledTimes(2);

    unmount();
  });
});
