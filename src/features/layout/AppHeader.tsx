import logo from '@/assets/images/logo.svg';
import { UnitsMenu } from '@/features/units/UnitsMenu';
import type { Units } from '@/features/units/units';

interface AppHeaderProps {
  units: Units;
  onUnitsChange: (units: Units) => void;
}

export function AppHeader({ units, onUnitsChange }: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4">
      <div className="flex items-center">
        <img src={logo} alt="Weather Now" className="h-7 w-auto md:h-10" />
      </div>

      <UnitsMenu units={units} onUnitsChange={onUnitsChange} />
    </header>
  );
}
