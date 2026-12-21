import dropdownIcon from '@/assets/images/icon-dropdown.svg';
import unitsIcon from '@/assets/images/icon-units.svg';
import logo from '@/assets/images/logo.svg';

export function AppHeader() {
  return (
    <header className="flex items-center justify-between gap-4">
      <div className="flex items-center">
        <img src={logo} alt="Weather Now" className="h-7 w-auto md:h-10" />
      </div>

      <button
        type="button"
        className="flex items-center gap-2 rounded-lg bg-neutral-800 px-3 py-2 text-base font-medium text-neutral-0 transition-colors hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0 md:px-4 md:py-2.5"
      >
        <img src={unitsIcon} alt="" aria-hidden="true" className="size-4" />
        Units
        <img src={dropdownIcon} alt="" aria-hidden="true" className="size-3" />
      </button>
    </header>
  );
}
