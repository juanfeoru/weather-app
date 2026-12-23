import type { WeatherCondition } from '@/types/weather';

export function wmoCodeToCondition(code: number): WeatherCondition {
  switch (code) {
    case 0:
      return 'sunny';
    case 1:
    case 2:
      return 'partly-cloudy';
    case 3:
      return 'overcast';
    case 45:
    case 48:
      return 'fog';
    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return 'drizzle';
    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
    case 80:
    case 81:
    case 82:
      return 'rain';
    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
      return 'snow';
    case 95:
    case 96:
    case 99:
      return 'storm';
    default:
      return 'overcast';
  }
}
