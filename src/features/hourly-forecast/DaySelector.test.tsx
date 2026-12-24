import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { DaySelector } from '@/features/hourly-forecast/DaySelector';

const DAYS = [
  { id: 'day-1', longLabel: 'Thursday' },
  { id: 'day-2', longLabel: 'Friday' },
  { id: 'day-3', longLabel: 'Saturday' },
];

describe('DaySelector', () => {
  it('shows the selected day on the trigger', () => {
    render(<DaySelector days={DAYS} selectedDayId="day-1" onSelectDay={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Forecast day: Thursday' })).toBeInTheDocument();
  });

  it('opens the menu when clicked', async () => {
    const user = userEvent.setup();
    render(<DaySelector days={DAYS} selectedDayId="day-1" onSelectDay={vi.fn()} />);
    const trigger = screen.getByRole('button', { name: 'Forecast day: Thursday' });

    await user.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('menu', { name: 'Forecast day' })).toBeInTheDocument();
  });

  it('calls onSelectDay, closes the menu and restores focus when a day is clicked', async () => {
    const user = userEvent.setup();
    const onSelectDay = vi.fn();
    render(<DaySelector days={DAYS} selectedDayId="day-1" onSelectDay={onSelectDay} />);
    const trigger = screen.getByRole('button', { name: 'Forecast day: Thursday' });

    await user.click(trigger);
    await user.click(screen.getByRole('menuitemradio', { name: 'Friday' }));

    expect(onSelectDay).toHaveBeenCalledTimes(1);
    expect(onSelectDay).toHaveBeenCalledWith('day-2');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('opens with Enter and focuses the selected day', async () => {
    const user = userEvent.setup();
    render(<DaySelector days={DAYS} selectedDayId="day-2" onSelectDay={vi.fn()} />);
    const trigger = screen.getByRole('button', { name: 'Forecast day: Friday' });

    trigger.focus();
    await user.keyboard('{Enter}');

    const selectedDay = screen.getByRole('menuitemradio', { name: 'Friday' });
    expect(selectedDay).toHaveAttribute('aria-checked', 'true');
    expect(selectedDay).toHaveFocus();
  });

  it('moves focus between days with the arrow keys', async () => {
    const user = userEvent.setup();
    render(<DaySelector days={DAYS} selectedDayId="day-1" onSelectDay={vi.fn()} />);
    const trigger = screen.getByRole('button', { name: 'Forecast day: Thursday' });

    trigger.focus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitemradio', { name: 'Thursday' })).toHaveFocus();

    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('menuitemradio', { name: 'Friday' })).toHaveFocus();

    await user.keyboard('{ArrowUp}');
    expect(screen.getByRole('menuitemradio', { name: 'Thursday' })).toHaveFocus();
  });

  it('selects a day with the keyboard and restores focus', async () => {
    const user = userEvent.setup();
    const onSelectDay = vi.fn();
    render(<DaySelector days={DAYS} selectedDayId="day-1" onSelectDay={onSelectDay} />);
    const trigger = screen.getByRole('button', { name: 'Forecast day: Thursday' });

    trigger.focus();
    await user.keyboard('{Enter}');
    await user.keyboard('{ArrowDown}');
    await user.keyboard('{Enter}');

    expect(onSelectDay).toHaveBeenCalledTimes(1);
    expect(onSelectDay).toHaveBeenCalledWith('day-2');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('closes with Escape and restores focus to the trigger', async () => {
    const user = userEvent.setup();
    render(<DaySelector days={DAYS} selectedDayId="day-1" onSelectDay={vi.fn()} />);
    const trigger = screen.getByRole('button', { name: 'Forecast day: Thursday' });

    await user.click(trigger);
    expect(screen.getByRole('menu', { name: 'Forecast day' })).toBeInTheDocument();

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('closes when clicking outside', async () => {
    const user = userEvent.setup();
    render(<DaySelector days={DAYS} selectedDayId="day-1" onSelectDay={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: 'Forecast day: Thursday' }));
    await user.click(document.body);

    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
});
