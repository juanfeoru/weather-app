import dropdownIcon from '@/assets/images/icon-dropdown.svg';
import { CurrentMetrics } from '@/features/current-weather/CurrentMetrics';

const SKELETON_DAILY_DAYS = Array.from({ length: 7 }, (_, index) => index);
const SKELETON_HOURLY_ROWS = Array.from({ length: 12 }, (_, index) => index);

export function WeatherLoading() {
  return (
    <div
      aria-busy="true"
      className="mt-8 grid gap-8 md:mt-12 xl:grid-cols-[minmax(0,1fr)_384px] xl:gap-8"
    >
      <div className="flex flex-col">
        <section
          aria-label="Current weather"
          className="flex min-h-71.5 items-center justify-center rounded-[20px] bg-neutral-800 px-6 py-10"
        >
          <div role="status" className="flex flex-col items-center gap-3.5">
            <div className="flex items-center gap-2.5" aria-hidden="true">
              <span
                className="size-3 animate-bounce rounded-full bg-neutral-0 motion-reduce:animate-none"
                style={{ animationDelay: '-0.3s' }}
              />
              <span
                className="size-3 animate-bounce rounded-full bg-neutral-0 motion-reduce:animate-none"
                style={{ animationDelay: '-0.15s' }}
              />
              <span className="size-3 animate-bounce rounded-full bg-neutral-0 motion-reduce:animate-none" />
            </div>
            <p className="text-lg text-neutral-0">Loading...</p>
          </div>
        </section>

        <CurrentMetrics feelsLike="—" humidity="—" wind="—" precipitation="—" />

        <section aria-labelledby="daily-forecast-loading-heading" className="mt-8 md:mt-12">
          <h2 id="daily-forecast-loading-heading" className="text-xl font-semibold text-neutral-0">
            Daily forecast
          </h2>

          <ul className="mt-4 grid grid-cols-3 gap-4 md:grid-cols-7" aria-hidden="true">
            {SKELETON_DAILY_DAYS.map((day) => (
              <li key={day} className="min-h-41.25 rounded-2xl bg-neutral-800 md:min-h-41" />
            ))}
          </ul>
        </section>
      </div>

      <section
        aria-labelledby="hourly-forecast-loading-heading"
        className="flex flex-col rounded-[20px] bg-neutral-800 px-4 py-5 md:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="hourly-forecast-loading-heading" className="text-xl font-semibold text-neutral-0">
            Hourly forecast
          </h2>

          <div
            aria-hidden="true"
            className="flex h-9.5 items-center gap-3 rounded-lg bg-neutral-600 px-4 text-base font-medium text-neutral-0"
          >
            —
            <img src={dropdownIcon} alt="" aria-hidden="true" className="size-3" />
          </div>
        </div>

        <ul
          className="mt-4 flex max-h-147.5 flex-col gap-4.5 overflow-y-auto pr-1 [scrollbar-color:var(--color-neutral-600)_transparent] scrollbar-thin"
          aria-hidden="true"
        >
          {SKELETON_HOURLY_ROWS.map((row) => (
            <li key={row} className="min-h-14.5 shrink-0 rounded-xl bg-neutral-700" />
          ))}
        </ul>
      </section>
    </div>
  );
}
