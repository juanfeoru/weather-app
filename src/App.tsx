import { useState } from 'react';

import { CurrentMetrics } from '@/features/current-weather/CurrentMetrics';
import { CurrentWeatherCard } from '@/features/current-weather/CurrentWeatherCard';
import { DailyForecast } from '@/features/daily-forecast/DailyForecast';
import { HourlyForecast } from '@/features/hourly-forecast/HourlyForecast';
import { AppHeader } from '@/features/layout/AppHeader';
import { Hero } from '@/features/layout/Hero';
import { SearchForm } from '@/features/search/SearchForm';
import { METRIC_UNITS, type Units } from '@/features/units/units';
import {
  MOCK_CURRENT_WEATHER,
  MOCK_DAILY_FORECAST,
  MOCK_DEFAULT_DAY_ID,
  MOCK_HOURLY_FORECAST,
} from '@/mocks/weather';

const DAY_OPTIONS = MOCK_DAILY_FORECAST.map((day) => ({
  id: day.id,
  longLabel: day.longLabel,
}));

export default function App() {
  const [units, setUnits] = useState<Units>(METRIC_UNITS);
  const [selectedDayId, setSelectedDayId] = useState(MOCK_DEFAULT_DAY_ID);

  const hourlyForecast = MOCK_HOURLY_FORECAST[selectedDayId] ?? [];

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col px-4 pt-4 md:px-8 md:pt-12">
      <AppHeader units={units} onUnitsChange={setUnits} />

      <main className="flex flex-1 flex-col">
        <Hero />

        <div className="mt-12 md:mt-16">
          <SearchForm />
        </div>

        <div className="mt-8 grid gap-8 md:mt-12 xl:grid-cols-[minmax(0,1fr)_384px] xl:gap-8">
          <div className="flex flex-col">
            <CurrentWeatherCard
              locationName={MOCK_CURRENT_WEATHER.locationName}
              dateLabel={MOCK_CURRENT_WEATHER.dateLabel}
              condition={MOCK_CURRENT_WEATHER.condition}
              temperatureLabel={MOCK_CURRENT_WEATHER.temperatureLabel}
            />

            <CurrentMetrics {...MOCK_CURRENT_WEATHER.metrics} />

            <DailyForecast days={MOCK_DAILY_FORECAST} />
          </div>

          <HourlyForecast
            days={DAY_OPTIONS}
            selectedDayId={selectedDayId}
            onSelectDay={setSelectedDayId}
            hours={hourlyForecast}
          />
        </div>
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
