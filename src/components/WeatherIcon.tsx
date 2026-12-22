import drizzleIcon from '@/assets/images/icon-drizzle.webp';
import fogIcon from '@/assets/images/icon-fog.webp';
import overcastIcon from '@/assets/images/icon-overcast.webp';
import partlyCloudyIcon from '@/assets/images/icon-partly-cloudy.webp';
import rainIcon from '@/assets/images/icon-rain.webp';
import snowIcon from '@/assets/images/icon-snow.webp';
import stormIcon from '@/assets/images/icon-storm.webp';
import sunnyIcon from '@/assets/images/icon-sunny.webp';
import type { WeatherCondition } from '@/types/weather';

const ICON_SOURCES: Record<WeatherCondition, string> = {
  sunny: sunnyIcon,
  'partly-cloudy': partlyCloudyIcon,
  overcast: overcastIcon,
  fog: fogIcon,
  drizzle: drizzleIcon,
  rain: rainIcon,
  snow: snowIcon,
  storm: stormIcon,
};

interface WeatherIconProps {
  condition: WeatherCondition;
  label?: string;
  className?: string;
}

export function WeatherIcon({ condition, label, className }: WeatherIconProps) {
  return (
    <img
      src={ICON_SOURCES[condition]}
      alt={label ?? ''}
      aria-hidden={label ? undefined : true}
      className={className}
    />
  );
}
