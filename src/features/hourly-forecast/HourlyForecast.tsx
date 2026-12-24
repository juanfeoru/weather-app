import { WeatherIcon } from '@/components/WeatherIcon';
import { DaySelector, type DayOption } from '@/features/hourly-forecast/DaySelector';
import type { WeatherCondition } from '@/types/weather';

export interface HourlyForecastHour {
  id: string;
  timeLabel: string;
  condition: WeatherCondition;
  temperatureLabel: string;
}

interface HourlyForecastProps {
  days: DayOption[];
  selectedDayId: string;
  onSelectDay: (dayId: string) => void;
  hours: HourlyForecastHour[];
}

export function HourlyForecast({ days, selectedDayId, onSelectDay, hours }: HourlyForecastProps) {
  return (
    <section
      aria-labelledby="hourly-forecast-heading"
      className="flex flex-col rounded-[20px] bg-neutral-800 px-4 py-5 md:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="hourly-forecast-heading" className="text-xl font-semibold text-neutral-0">
          Hourly forecast
        </h2>
        <DaySelector days={days} selectedDayId={selectedDayId} onSelectDay={onSelectDay} />
      </div>

      <ul
        tabIndex={0}
        aria-label="Hourly forecast hours"
        className="mt-4 flex max-h-147.5 flex-col gap-4.5 overflow-y-auto pr-1 [scrollbar-color:var(--color-neutral-600)_transparent] scrollbar-thin focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0"
      >
        {hours.map((hour) => (
          <li
            key={hour.id}
            className="flex min-h-[58px] shrink-0 items-center justify-between gap-4 rounded-xl bg-neutral-700 px-3"
          >
            <span className="flex items-center gap-2">
              <WeatherIcon condition={hour.condition} className="size-10 shrink-0" />
              <span className="text-xl text-neutral-0">{hour.timeLabel}</span>
            </span>
            <span className="text-lg text-neutral-0">{hour.temperatureLabel}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
