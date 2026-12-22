import type { Metric } from '@/types/weather';

interface MetricCardProps {
  metric: Metric;
}

export function MetricCard({ metric }: MetricCardProps) {
  return (
    <div className="flex min-h-29.5 flex-col justify-between gap-2 rounded-2xl bg-neutral-800 p-5">
      <dt className="text-lg text-neutral-300">{metric.label}</dt>
      <dd className="text-[32px] leading-none font-light text-neutral-0 max-[359px]:text-2xl">
        {metric.value}
      </dd>
    </div>
  );
}
