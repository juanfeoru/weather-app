import { useEffect, useRef, useState } from 'react';

import dropdownIcon from '@/assets/images/icon-dropdown.svg';

export interface DayOption {
  id: string;
  longLabel: string;
}

interface DaySelectorProps {
  days: DayOption[];
  selectedDayId: string;
  onSelectDay: (dayId: string) => void;
}

export function DaySelector({ days, selectedDayId, onSelectDay }: DaySelectorProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!(event.target instanceof Node) || !containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const selectedDay = days.find((day) => day.id === selectedDayId);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="flex h-9.5 items-center gap-3 rounded-lg bg-neutral-600 px-4 text-base font-medium text-neutral-0 transition-colors hover:bg-neutral-600/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0"
      >
        {selectedDay?.longLabel ?? '—'}
        <img src={dropdownIcon} alt="" aria-hidden="true" className="size-3" />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Forecast day"
          className="absolute top-full right-0 z-20 mt-1 flex w-53.5 flex-col gap-0.5 rounded-xl bg-neutral-800 p-2 shadow-lg"
        >
          {days.map((day) => {
            const isSelected = day.id === selectedDayId;

            return (
              <button
                key={day.id}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => {
                  onSelectDay(day.id);
                  setOpen(false);
                }}
                className={`flex h-10 w-full items-center rounded-lg px-2 text-left text-base text-neutral-0 transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0 ${
                  isSelected ? 'bg-neutral-700' : ''
                }`}
              >
                {day.longLabel}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
