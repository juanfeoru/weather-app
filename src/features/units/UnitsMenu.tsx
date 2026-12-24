import checkmarkIcon from '@/assets/images/icon-checkmark.svg';
import dropdownIcon from '@/assets/images/icon-dropdown.svg';
import unitsIcon from '@/assets/images/icon-units.svg';
import { useMenu } from '@/hooks/useMenu';
import {
  IMPERIAL_UNITS,
  METRIC_UNITS,
  isMetricUnits,
  type PrecipitationUnit,
  type TemperatureUnit,
  type Units,
  type WindSpeedUnit,
} from '@/lib/units';

const TEMPERATURE_OPTIONS: { value: TemperatureUnit; label: string }[] = [
  { value: 'celsius', label: 'Celsius (°C)' },
  { value: 'fahrenheit', label: 'Fahrenheit (°F)' },
];

const WIND_OPTIONS: { value: WindSpeedUnit; label: string }[] = [
  { value: 'kmh', label: 'km/h' },
  { value: 'mph', label: 'mph' },
];

const PRECIPITATION_OPTIONS: { value: PrecipitationUnit; label: string }[] = [
  { value: 'mm', label: 'Millimeters (mm)' },
  { value: 'in', label: 'Inches (in)' },
];

const ITEM_CLASSES =
  'flex h-10 w-full items-center rounded-lg px-2 text-left text-base text-neutral-0 transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0';

const SECTION_LABEL_CLASSES = 'mb-1.5 px-2 text-sm leading-5 text-neutral-300';

interface UnitsMenuProps {
  units: Units;
  onUnitsChange: (units: Units) => void;
}

interface OptionButtonProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
}

function OptionButton({ label, selected, onSelect }: OptionButtonProps) {
  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={selected}
      tabIndex={-1}
      onClick={onSelect}
      className={`${ITEM_CLASSES} justify-between gap-2 ${selected ? 'bg-neutral-700' : ''}`}
    >
      {label}
      {selected && (
        <img src={checkmarkIcon} alt="" aria-hidden="true" className="size-3.5 shrink-0" />
      )}
    </button>
  );
}

export function UnitsMenu({ units, onUnitsChange }: UnitsMenuProps) {
  const {
    open,
    containerRef,
    triggerRef,
    menuRef,
    handleTriggerClick,
    handleTriggerKeyDown,
    handleMenuKeyDown,
  } = useMenu();

  const isMetric = isMetricUnits(units);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? 'units-menu' : undefined}
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        className="inline-flex h-8 items-center gap-2 rounded-lg bg-neutral-800 px-2.5 text-sm font-medium text-neutral-0 transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0 md:h-11 md:gap-3 md:px-4 md:text-base"
      >
        <img src={unitsIcon} alt="" aria-hidden="true" className="size-3.5 md:size-4" />
        Units
        <img src={dropdownIcon} alt="" aria-hidden="true" className="size-2.5 md:size-3" />
      </button>

      {open && (
        <div
          ref={menuRef}
          id="units-menu"
          role="menu"
          aria-label="Units"
          onKeyDown={handleMenuKeyDown}
          className="absolute top-full right-0 z-20 mt-2 w-53.5 rounded-xl bg-neutral-800 p-2 shadow-lg"
        >
          <button
            type="button"
            role="menuitem"
            tabIndex={-1}
            onClick={() => onUnitsChange(isMetric ? IMPERIAL_UNITS : METRIC_UNITS)}
            className={ITEM_CLASSES}
          >
            Switch to {isMetric ? 'Imperial' : 'Metric'}
          </button>

          <div role="group" aria-labelledby="units-temperature-label" className="mt-1">
            <p id="units-temperature-label" className={SECTION_LABEL_CLASSES}>
              Temperature
            </p>
            {TEMPERATURE_OPTIONS.map((option) => (
              <OptionButton
                key={option.value}
                label={option.label}
                selected={units.temperature === option.value}
                onSelect={() => onUnitsChange({ ...units, temperature: option.value })}
              />
            ))}
          </div>

          <div
            role="separator"
            aria-hidden="true"
            className="-mx-2 mt-1.5 mb-2.5 h-px bg-neutral-600"
          />

          <div role="group" aria-labelledby="units-wind-label">
            <p id="units-wind-label" className={SECTION_LABEL_CLASSES}>
              Wind Speed
            </p>
            {WIND_OPTIONS.map((option) => (
              <OptionButton
                key={option.value}
                label={option.label}
                selected={units.wind === option.value}
                onSelect={() => onUnitsChange({ ...units, wind: option.value })}
              />
            ))}
          </div>

          <div
            role="separator"
            aria-hidden="true"
            className="-mx-2 mt-1.5 mb-2.5 h-px bg-neutral-600"
          />

          <div role="group" aria-labelledby="units-precipitation-label">
            <p id="units-precipitation-label" className={SECTION_LABEL_CLASSES}>
              Precipitation
            </p>
            {PRECIPITATION_OPTIONS.map((option) => (
              <OptionButton
                key={option.value}
                label={option.label}
                selected={units.precipitation === option.value}
                onSelect={() => onUnitsChange({ ...units, precipitation: option.value })}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
