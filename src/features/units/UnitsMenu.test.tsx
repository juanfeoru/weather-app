import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { UnitsMenu } from '@/features/units/UnitsMenu';
import { IMPERIAL_UNITS, METRIC_UNITS, type Units } from '@/lib/units';

function renderUnitsMenu(units: Units = METRIC_UNITS) {
  const onUnitsChange = vi.fn();

  render(<UnitsMenu units={units} onUnitsChange={onUnitsChange} />);

  return {
    trigger: screen.getByRole('button', { name: 'Units' }),
    onUnitsChange,
  };
}

describe('UnitsMenu', () => {
  it('shows the current units as checked when opened', async () => {
    const user = userEvent.setup();
    const { trigger } = renderUnitsMenu();

    await user.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menu', { name: 'Units' })).toBeInTheDocument();
    expect(screen.getByRole('menuitemradio', { name: 'Celsius (°C)' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(screen.getByRole('menuitemradio', { name: 'km/h' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(screen.getByRole('menuitemradio', { name: 'Millimeters (mm)' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(screen.getByRole('menuitemradio', { name: 'Fahrenheit (°F)' })).toHaveAttribute(
      'aria-checked',
      'false',
    );
  });

  it('switches from metric to imperial', async () => {
    const user = userEvent.setup();
    const { trigger, onUnitsChange } = renderUnitsMenu();

    await user.click(trigger);
    await user.click(screen.getByRole('menuitem', { name: 'Switch to Imperial' }));

    expect(onUnitsChange).toHaveBeenCalledWith(IMPERIAL_UNITS);
  });

  it('switches from imperial to metric', async () => {
    const user = userEvent.setup();
    const { trigger, onUnitsChange } = renderUnitsMenu(IMPERIAL_UNITS);

    await user.click(trigger);
    await user.click(screen.getByRole('menuitem', { name: 'Switch to Metric' }));

    expect(onUnitsChange).toHaveBeenCalledWith(METRIC_UNITS);
  });

  it('changes only the temperature unit', async () => {
    const user = userEvent.setup();
    const { trigger, onUnitsChange } = renderUnitsMenu();

    await user.click(trigger);
    await user.click(screen.getByRole('menuitemradio', { name: 'Fahrenheit (°F)' }));

    expect(onUnitsChange).toHaveBeenCalledWith({
      ...METRIC_UNITS,
      temperature: 'fahrenheit',
    });
  });

  it('changes only the wind speed unit', async () => {
    const user = userEvent.setup();
    const { trigger, onUnitsChange } = renderUnitsMenu();

    await user.click(trigger);
    await user.click(screen.getByRole('menuitemradio', { name: 'mph' }));

    expect(onUnitsChange).toHaveBeenCalledWith({ ...METRIC_UNITS, wind: 'mph' });
  });

  it('changes only the precipitation unit', async () => {
    const user = userEvent.setup();
    const { trigger, onUnitsChange } = renderUnitsMenu();

    await user.click(trigger);
    await user.click(screen.getByRole('menuitemradio', { name: 'Inches (in)' }));

    expect(onUnitsChange).toHaveBeenCalledWith({ ...METRIC_UNITS, precipitation: 'in' });
  });

  it('opens with Enter focusing the first item and closes with Escape', async () => {
    const user = userEvent.setup();
    const { trigger } = renderUnitsMenu();

    trigger.focus();
    await user.keyboard('{Enter}');

    expect(screen.getByRole('menuitem', { name: 'Switch to Imperial' })).toHaveFocus();

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('moves focus through all items with the arrow keys, Home and End', async () => {
    const user = userEvent.setup();
    const { trigger } = renderUnitsMenu();

    trigger.focus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Switch to Imperial' })).toHaveFocus();

    await user.keyboard('{End}');
    expect(screen.getByRole('menuitemradio', { name: 'Inches (in)' })).toHaveFocus();

    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitem', { name: 'Switch to Imperial' })).toHaveFocus();

    await user.keyboard('{ArrowUp}');
    expect(screen.getByRole('menuitemradio', { name: 'Inches (in)' })).toHaveFocus();
  });
});
