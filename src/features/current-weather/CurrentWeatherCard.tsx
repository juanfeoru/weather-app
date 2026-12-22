import bgLarge from '@/assets/images/bg-today-large.svg';
import bgSmall from '@/assets/images/bg-today-small.svg';
import { WeatherIcon } from '@/components/WeatherIcon';
import type { WeatherCondition } from '@/types/weather';

interface CurrentWeatherCardProps {
  locationName: string;
  dateLabel: string;
  condition: WeatherCondition;
  temperatureLabel: string;
}

export function CurrentWeatherCard({
  locationName,
  dateLabel,
  condition,
  temperatureLabel,
}: CurrentWeatherCardProps) {
  return (
    <section
      aria-label="Current weather"
      className="relative overflow-hidden rounded-[20px] bg-blue-700"
    >
      <img
        src={bgSmall}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover md:hidden"
      />
      <img
        src={bgLarge}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 hidden size-full object-cover md:block"
      />

      <div className="relative flex min-h-71.5 flex-col items-center px-6 py-10 text-center md:flex-row md:items-center md:justify-between md:py-6 md:text-left">
        <div>
          <h2 className="text-3xl font-semibold text-neutral-0">{locationName}</h2>
          <p className="mt-2 text-lg text-neutral-200">{dateLabel}</p>
        </div>

        <div className="mt-3 flex w-full items-center justify-between md:mt-0 md:w-auto md:justify-start md:gap-6">
          <WeatherIcon condition={condition} className="size-30 shrink-0 max-[359px]:size-24" />
          <p className="text-[100px] leading-none font-light text-neutral-0 max-[359px]:text-[80px]">
            {temperatureLabel}
          </p>
        </div>
      </div>
    </section>
  );
}
