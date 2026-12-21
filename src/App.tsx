import { AppHeader } from '@/features/layout/AppHeader';
import { Hero } from '@/features/layout/Hero';
import { SearchForm } from '@/features/search/SearchForm';

const METRIC_LABELS = ['Feels Like', 'Humidity', 'Wind', 'Precipitation'];
const PLACEHOLDER_DAYS = ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon'];
const PLACEHOLDER_HOURS = ['3 PM', '4 PM', '5 PM', '6 PM', '7 PM', '8 PM', '9 PM', '10 PM'];

export default function App() {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-304 flex-col px-4 pt-4 md:px-8 md:pt-12">
      <AppHeader />

      <main className="flex flex-1 flex-col">
        <Hero />

        <div className="mt-16 md:mt-20">
          <SearchForm />
        </div>

        <div className="mt-9 grid gap-8 md:mt-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-9">
          <div className="flex flex-col">
            <section
              aria-label="Current weather"
              className="grid min-h-71.5 place-items-center rounded-[20px] bg-blue-700 text-neutral-200"
            >
              Current weather
            </section>

            <div className="mt-6 grid grid-cols-2 gap-4 md:mt-8 md:grid-cols-4">
              {METRIC_LABELS.map((label) => (
                <div
                  key={label}
                  className="flex min-h-29 flex-col justify-between gap-2 rounded-2xl bg-neutral-800 p-5"
                >
                  <span className="text-base text-neutral-300 md:text-lg">{label}</span>
                  <span className="text-3xl text-neutral-0">—</span>
                </div>
              ))}
            </div>

            <section aria-labelledby="daily-forecast-heading" className="mt-10 md:mt-14">
              <h2 id="daily-forecast-heading" className="text-lg font-semibold text-neutral-0">
                Daily forecast
              </h2>
              <div className="mt-4 grid grid-cols-3 gap-4 md:grid-cols-7">
                {PLACEHOLDER_DAYS.map((day) => (
                  <div
                    key={day}
                    className="grid min-h-33 place-items-end rounded-2xl bg-neutral-800 p-4 text-base text-neutral-300 md:min-h-40"
                  >
                    {day}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section
            aria-labelledby="hourly-forecast-heading"
            className="flex flex-col rounded-[20px] bg-neutral-800 p-5 md:p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 id="hourly-forecast-heading" className="text-lg font-semibold text-neutral-0">
                Hourly forecast
              </h2>
              <span className="rounded-lg bg-neutral-700 px-4 py-2 text-sm text-neutral-200">
                Tuesday
              </span>
            </div>

            <div className="mt-6 flex flex-1 flex-col gap-4">
              {PLACEHOLDER_HOURS.map((hour) => (
                <div
                  key={hour}
                  className="flex min-h-14.5 items-center rounded-xl bg-neutral-700/60 px-4 text-base text-neutral-300"
                >
                  {hour}
                </div>
              ))}
            </div>
          </section>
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
