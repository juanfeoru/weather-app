import dropdownIcon from '@/assets/images/icon-dropdown.svg';
import { useMenu } from '@/hooks/useMenu';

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
  const {
    open,
    containerRef,
    triggerRef,
    menuRef,
    handleTriggerClick,
    handleTriggerKeyDown,
    handleMenuKeyDown,
    closeMenu,
  } = useMenu('selected');

  const selectedDay = days.find((day) => day.id === selectedDayId);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? 'day-selector-menu' : undefined}
        aria-label={`Forecast day: ${selectedDay?.longLabel ?? '—'}`}
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        className="flex h-9.5 items-center gap-3 rounded-lg bg-neutral-600 px-4 text-base font-medium text-neutral-0 transition-colors hover:bg-neutral-600/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0"
      >
        {selectedDay?.longLabel ?? '—'}
        <img src={dropdownIcon} alt="" aria-hidden="true" className="size-3" />
      </button>

      {open && (
        <div
          ref={menuRef}
          id="day-selector-menu"
          role="menu"
          aria-label="Forecast day"
          onKeyDown={handleMenuKeyDown}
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
                tabIndex={-1}
                onClick={() => {
                  onSelectDay(day.id);
                  closeMenu(true);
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
