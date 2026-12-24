import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useLocationSearch } from '@/hooks/useLocationSearch';
import { searchLocations } from '@/services/geocoding';
import type { GeocodingResult } from '@/types/api';
import type { Location } from '@/types/weather';

vi.mock('@/services/geocoding', () => ({
  searchLocations: vi.fn(),
}));

const searchLocationsMock = vi.mocked(searchLocations);

const BERLIN_RESULT: GeocodingResult = {
  id: 2950159,
  name: 'Berlin',
  latitude: 52.52437,
  longitude: 13.41053,
  country: 'Germany',
  admin1: 'State of Berlin',
};

const BERLIN: Location = {
  id: 2950159,
  name: 'Berlin',
  latitude: 52.52437,
  longitude: 13.41053,
  country: 'Germany',
  admin1: 'State of Berlin',
};

const PARIS_RESULT: GeocodingResult = {
  id: 2988507,
  name: 'Paris',
  latitude: 48.8566,
  longitude: 2.3522,
  country: 'France',
  admin1: 'Île-de-France',
};

const PARIS: Location = {
  id: 2988507,
  name: 'Paris',
  latitude: 48.8566,
  longitude: 2.3522,
  country: 'France',
  admin1: 'Île-de-France',
};

describe('useLocationSearch', () => {
  beforeEach(() => {
    searchLocationsMock.mockReset();
  });

  it('stays idle for queries shorter than two characters', () => {
    const { result } = renderHook(() => useLocationSearch());

    act(() => {
      result.current.setQuery('b');
    });

    expect(result.current.state).toEqual({ status: 'idle' });
    expect(searchLocationsMock).not.toHaveBeenCalled();
  });

  it('debounces requests and exposes mapped results', async () => {
    searchLocationsMock.mockResolvedValue([BERLIN_RESULT]);
    const { result } = renderHook(() => useLocationSearch());

    act(() => {
      result.current.setQuery('ber');
    });
    expect(result.current.state).toEqual({ status: 'searching' });

    act(() => {
      result.current.setQuery('berlin');
    });

    await waitFor(() =>
      expect(result.current.state).toEqual({ status: 'results', results: [BERLIN] }),
    );
    expect(searchLocationsMock).toHaveBeenCalledTimes(1);
    expect(searchLocationsMock).toHaveBeenCalledWith('berlin', expect.any(AbortSignal));
  });

  it('returns empty when no places are found', async () => {
    searchLocationsMock.mockResolvedValue([]);
    const { result } = renderHook(() => useLocationSearch());

    act(() => {
      result.current.setQuery('zzzz');
    });

    await waitFor(() => expect(result.current.state).toEqual({ status: 'empty' }));
  });

  it('returns error when the search fails', async () => {
    searchLocationsMock.mockRejectedValue(new Error('Network error'));
    const { result } = renderHook(() => useLocationSearch());

    act(() => {
      result.current.setQuery('berlin');
    });

    await waitFor(() => expect(result.current.state).toEqual({ status: 'error' }));
  });

  it('ignores stale responses from previous queries', async () => {
    let resolveBerlin: (results: GeocodingResult[]) => void = () => undefined;
    let resolveParis: (results: GeocodingResult[]) => void = () => undefined;

    searchLocationsMock
      .mockImplementationOnce(
        () =>
          new Promise<GeocodingResult[]>((resolve) => {
            resolveBerlin = resolve;
          }),
      )
      .mockImplementationOnce(
        () =>
          new Promise<GeocodingResult[]>((resolve) => {
            resolveParis = resolve;
          }),
      );

    const { result } = renderHook(() => useLocationSearch());

    act(() => {
      result.current.setQuery('ber');
    });
    await waitFor(() => expect(searchLocationsMock).toHaveBeenCalledTimes(1), { timeout: 2000 });

    act(() => {
      result.current.setQuery('paris');
    });
    await waitFor(() => expect(searchLocationsMock).toHaveBeenCalledTimes(2), { timeout: 2000 });

    await act(async () => {
      resolveParis([PARIS_RESULT]);
      await Promise.resolve();
    });
    await waitFor(() =>
      expect(result.current.state).toEqual({ status: 'results', results: [PARIS] }),
    );

    await act(async () => {
      resolveBerlin([BERLIN_RESULT]);
      await Promise.resolve();
    });
    expect(result.current.state).toEqual({ status: 'results', results: [PARIS] });
  });

  it('reset clears the query, the result and any pending request', async () => {
    searchLocationsMock.mockResolvedValue([BERLIN_RESULT]);
    const { result } = renderHook(() => useLocationSearch());

    act(() => {
      result.current.setQuery('ber');
    });
    act(() => {
      result.current.reset();
    });

    expect(result.current.query).toBe('');
    expect(result.current.state).toEqual({ status: 'idle' });

    await new Promise((resolve) => setTimeout(resolve, 350));
    expect(searchLocationsMock).not.toHaveBeenCalled();
  });
});
