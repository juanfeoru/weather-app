import errorIcon from '@/assets/images/icon-error.svg';
import retryIcon from '@/assets/images/icon-retry.svg';

interface WeatherErrorProps {
  onRetry: () => void;
}

export function WeatherError({ onRetry }: WeatherErrorProps) {
  return (
    <section
      role="alert"
      aria-labelledby="weather-error-heading"
      className="mt-20 flex flex-col items-center px-4 text-center md:mt-27"
    >
      <img src={errorIcon} alt="" aria-hidden="true" className="size-10" />

      <h1
        id="weather-error-heading"
        className="mt-7 font-display text-[36px] leading-[1.2] font-bold text-neutral-0 md:text-[52px]"
      >
        Something went wrong
      </h1>

      <p className="mt-6 max-w-135 text-xl leading-tight text-neutral-200">
        We couldn’t connect to the server (API error). Please try again in a few moments.
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-5.5 flex h-11 items-center gap-2 rounded-lg bg-neutral-800 px-4 text-base font-medium text-neutral-0 transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0"
      >
        <img src={retryIcon} alt="" aria-hidden="true" className="size-4" />
        Retry
      </button>
    </section>
  );
}
