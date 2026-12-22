import { MetricCard } from '@/components/MetricCard';
import type { Metric } from '@/types/weather';

interface CurrentMetricsProps {
  feelsLike: string;
  humidity: string;
  wind: string;
  precipitation: string;
}

export function CurrentMetrics({ feelsLike, humidity, wind, precipitation }: CurrentMetricsProps) {
  const metrics: Metric[] = [
    { label: 'Feels Like', value: feelsLike },
    { label: 'Humidity', value: humidity },
    { label: 'Wind', value: wind },
    { label: 'Precipitation', value: precipitation },
  ];

  return (
    <dl className="mt-5 grid grid-cols-2 gap-4 md:mt-8 md:grid-cols-4 md:gap-6">
      {metrics.map((metric) => (
        <MetricCard key={metric.label} metric={metric} />
      ))}
    </dl>
  );
}
