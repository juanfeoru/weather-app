import { beforeEach, describe, expect, it, vi } from 'vitest';

import { IMPERIAL_UNITS, METRIC_UNITS } from '@/lib/units';
import { loadUnits, saveUnits } from '@/lib/units-storage';

const STORAGE_KEY = 'weather-now:units';

beforeEach(() => {
  localStorage.clear();
});

describe('loadUnits', () => {
  it('returns metric units when nothing is saved', () => {
    expect(loadUnits()).toEqual(METRIC_UNITS);
  });

  it('returns metric units when the saved value is not valid JSON', () => {
    localStorage.setItem(STORAGE_KEY, '{roto');

    expect(loadUnits()).toEqual(METRIC_UNITS);
  });

  it('returns metric units when the saved value is not an object', () => {
    localStorage.setItem(STORAGE_KEY, '[1, 2]');

    expect(loadUnits()).toEqual(METRIC_UNITS);
  });

  it('returns metric units when a field is missing', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ temperature: 'celsius', wind: 'kmh' }));

    expect(loadUnits()).toEqual(METRIC_UNITS);
  });

  it('returns metric units when a field has an impermissible value', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ temperature: 'kelvin', wind: 'mph', precipitation: 'in' }),
    );

    expect(loadUnits()).toEqual(METRIC_UNITS);
  });

  it('returns stored mixed units unchanged', () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ temperature: 'celsius', wind: 'mph', precipitation: 'in' }),
    );

    expect(loadUnits()).toEqual({ temperature: 'celsius', wind: 'mph', precipitation: 'in' });
  });
});

describe('saveUnits', () => {
  it('saves units that loadUnits can read back', () => {
    saveUnits(IMPERIAL_UNITS);

    expect(loadUnits()).toEqual(IMPERIAL_UNITS);
  });

  it('does not throw when storage is blocked', () => {
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage blocked');
    });

    expect(() => saveUnits(IMPERIAL_UNITS)).not.toThrow();

    setItemSpy.mockRestore();
  });
});
