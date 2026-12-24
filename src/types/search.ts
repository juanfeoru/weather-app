import type { Location } from './weather';

export type LocationSearchState =
  | { status: 'idle' }
  | { status: 'searching' }
  | { status: 'results'; results: Location[] }
  | { status: 'empty' }
  | { status: 'error' };
