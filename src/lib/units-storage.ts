import { METRIC_UNITS, type Units } from './units';

const STORAGE_KEY = 'weather-now:units';

export function loadUnits(): Units {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return METRIC_UNITS;

    const parsed: unknown = JSON.parse(raw);

    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return METRIC_UNITS;

    if (!('temperature' in parsed) || !('wind' in parsed) || !('precipitation' in parsed))
      return METRIC_UNITS;

    if (
      (parsed.temperature !== 'celsius' && parsed.temperature !== 'fahrenheit') ||
      (parsed.wind !== 'kmh' && parsed.wind !== 'mph') ||
      (parsed.precipitation !== 'mm' && parsed.precipitation !== 'in')
    )
      return METRIC_UNITS;

    return {
      temperature: parsed.temperature,
      wind: parsed.wind,
      precipitation: parsed.precipitation,
    };
  } catch {
    return METRIC_UNITS;
  }
}

export function saveUnits(units: Units): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(units));
  } catch {
    // Si el navegador no deja usar localStorage, la app sigue funcionando
    // pero no recuerda las unidades.
  }
}
