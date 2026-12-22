import { WeatherIcon } from '@/components/WeatherIcon';
import type { WeatherCondition } from '@/types/weather';

export interface DailyForecastDay {
  id: string;
  shortLabel: string;
  longLabel: string;
  condition: WeatherCondition;
  maxTemperatureLabel: string;
  minTemperatureLabel: string;
}

interface DailyForecastProps {
  days: DailyForecastDay[];
}

export function DailyForecast({ days }: DailyForecastProps) {
  return (
    <section aria-labelledby="daily-forecast-heading" className="mt-8 md:mt-12">
      <h2 id="daily-forecast-heading" className="text-xl font-semibold text-neutral-0">
        Daily forecast
      </h2>

      <ul className="mt-4 grid grid-cols-3 gap-4 md:grid-cols-7">
        {days.map((day) => (
          <li
            key={day.id}
            className="flex min-h-41.25 flex-col items-center rounded-2xl bg-neutral-800 p-3 md:min-h-41"
          >
            <span className="text-lg font-medium text-neutral-0">{day.shortLabel}</span>
            <WeatherIcon condition={day.condition} className="my-auto size-15 shrink-0" />
            <div className="flex w-full items-center justify-between text-base">
              <span className="text-neutral-0">{day.maxTemperatureLabel}</span>
              <span className="text-neutral-300">{day.minTemperatureLabel}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
