import { useState } from 'react';

import { CurrentMetrics } from '@/features/current-weather/CurrentMetrics';
import { CurrentWeatherCard } from '@/features/current-weather/CurrentWeatherCard';
import { DailyForecast } from '@/features/daily-forecast/DailyForecast';
import { HourlyForecast } from '@/features/hourly-forecast/HourlyForecast';
import { AppHeader } from '@/features/layout/AppHeader';
import { Hero } from '@/features/layout/Hero';
import { SearchForm } from '@/features/search/SearchForm';
import { WeatherError } from '@/features/weather-state/WeatherError';
import { WeatherLoading } from '@/features/weather-state/WeatherLoading';
import { NoSearchResults } from '@/features/weather-state/NoSearchResults';
import { useWeather } from '@/hooks/useWeather';
import { useLocationSearch } from '@/hooks/useLocationSearch';
import { DEFAULT_LOCATION } from '@/lib/location';
import type { Units } from '@/lib/units';
import { toWeatherView } from '@/lib/weather-mapper';
import { loadUnits, saveUnits } from '@/lib/units-storage';
import type { Location } from '@/types/weather';

export default function App() {
  const [units, setUnits] = useState<Units>(loadUnits);
  const [location, setLocation] = useState<Location>(DEFAULT_LOCATION);
  const [selectedDayId, setSelectedDayId] = useState('');
  const { state: weatherState, retry } = useWeather(location);
  const { query, setQuery, state: searchState, reset: resetSearch } = useLocationSearch();

  function selectLocation(next: Location) {
    setLocation(next);
    setSelectedDayId('');
    resetSearch();
  }

  function submitSearch() {
    if (searchState.status !== 'results') return;

    const firstResult = searchState.results[0];
    if (!firstResult) return;

    selectLocation(firstResult);
  }

  function changeUnits(next: Units) {
    setUnits(next);
    saveUnits(next);
  }

  const view = weatherState.status === 'success' ? toWeatherView(weatherState.data, units) : null;
  const activeDayId =
    view && view.daily.some((day) => day.id === selectedDayId)
      ? selectedDayId
      : (view?.daily[0]?.id ?? '');
  const dayOptions = view?.daily.map(({ id, longLabel }) => ({ id, longLabel })) ?? [];
  const hourlyForecast = view?.hourlyByDay[activeDayId] ?? [];

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col px-4 pt-4 md:px-8 md:pt-12">
      <AppHeader units={units} onUnitsChange={changeUnits} />

      <main className="flex flex-1 flex-col">
        {weatherState.status === 'error' ? (
          <WeatherError onRetry={retry} />
        ) : (
          <>
            <Hero />

            <div className="mt-12 md:mt-16">
              <SearchForm
                query={query}
                onQueryChange={setQuery}
                onSubmit={submitSearch}
                searchState={searchState}
                onSelectLocation={selectLocation}
                onDismiss={resetSearch}
              />
            </div>

            {searchState.status === 'empty' ? (
              <NoSearchResults />
            ) : (
              <>
                {weatherState.status === 'loading' && <WeatherLoading />}

                {weatherState.status === 'success' && view && (
                  <div className="mt-8 grid gap-8 md:mt-12 xl:grid-cols-[minmax(0,1fr)_384px] xl:gap-8">
                    <div className="flex flex-col">
                      <CurrentWeatherCard
                        locationName={view.current.locationName}
                        dateLabel={view.current.dateLabel}
                        condition={view.current.condition}
                        temperatureLabel={view.current.temperatureLabel}
                      />

                      <CurrentMetrics {...view.metrics} />

                      <DailyForecast days={view.daily} />
                    </div>

                    <HourlyForecast
                      days={dayOptions}
                      selectedDayId={activeDayId}
                      onSelectDay={setSelectedDayId}
                      hours={hourlyForecast}
                    />
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>

      <footer className="pt-10 pb-6 text-center text-xs text-neutral-300">
        Challenge by{' '}
        <a
          href="https://www.frontendmentor.io?ref=challenge"
          target="_blank"
          rel="noreferrer"
          className="text-neutral-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0"
        >
          Frontend Mentor
        </a>
        . Coded by{' '}
        <a
          href="https://github.com/juanfeoru"
          target="_blank"
          rel="noreferrer"
          className="text-neutral-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0"
        >
          juanfeoru
        </a>
        .
      </footer>
    </div>
  );
}
