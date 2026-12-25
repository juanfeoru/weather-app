# Weather Now — Weather app solution

A responsive weather dashboard built for the [Frontend Mentor Weather app challenge](https://www.frontendmentor.io/challenges/weather-app-K1FhddVm49). It shows current conditions, key weather metrics, a 7-day forecast and an hourly forecast powered by the [Open-Meteo API](https://open-meteo.com/), with no API key or environment variables required.

![Weather Now on desktop showing the current weather and forecast for New York](./screenshots/desktop.png)

<p align="center">
  <img src="./screenshots/mobile.png" alt="Weather Now on mobile showing the same location in a single-column layout" width="320" />
</p>

## Features

- **Current weather card** with location, formatted date, condition icon and temperature.
- **Weather metrics**: feels like, humidity, wind speed and precipitation.
- **7-day forecast** with weekday, condition icon and daily high/low temperatures.
- **Hourly forecast** grouped by day. Today starts at the current hour; future days show the full 24 hours. The day selector switches between days.
- **Location search** with a 300 ms debounce, minimum query length of two characters and live suggestions. Loading, results, empty and error states are handled, and selecting a suggestion loads that place's weather.
- **Units menu**: quick switch between Metric and Imperial, plus independent temperature, wind speed and precipitation unit choices. The chosen units are remembered in `localStorage`.
- **Clear request states**: loading skeleton, API error with retry button, and an empty-search state.
- **Accessible keyboard interactions** for menus, search suggestions and the scrollable hourly list.
- **Mobile-first responsive layout** verified from 320 px up to 1440 px.
- **Automated tests** covering unit conversion, storage validation, formatters, data mapping, async hooks and interactive components.

## Tech stack

- [React 19](https://react.dev/) with function components and hooks
- [TypeScript](https://www.typescriptlang.org/) with `strict` enabled
- [Vite 8](https://vite.dev/) for development and production builds
- [Tailwind CSS v4](https://tailwindcss.com/) with design tokens defined in CSS
- [Open-Meteo Forecast API](https://open-meteo.com/en/docs) and [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- Native [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) with `AbortController`
- [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) + `user-event` + `jest-dom` with `jsdom`
- [ESLint](https://eslint.org/) and [Prettier](https://prettier.io/) for code quality and formatting

No routing, state management library, HTTP client or component library is used.

## Project structure

```text
src/
├── components/           Reusable presentational components
│   ├── MetricCard.tsx
│   └── WeatherIcon.tsx
├── features/             UI grouped by feature
│   ├── current-weather/  Current weather card and metrics
│   ├── daily-forecast/   7-day forecast
│   ├── hourly-forecast/  Hourly list and day selector
│   ├── layout/           Header, hero and page shell
│   ├── search/           Search form and suggestions panel
│   ├── units/            Units dropdown
│   └── weather-state/    Loading, error and no-results states
├── hooks/                useWeather, useLocationSearch and useMenu
├── lib/                  Units, storage, formatters, WMO codes and mappers
├── services/             Open-Meteo Forecast and Geocoding requests
├── types/                Separate API response and internal domain types
├── test/                 Vitest setup
├── App.tsx
└── main.tsx
```

## Getting started

### Prerequisites

- Node.js 24 or newer
- pnpm 12 or newer

### Run locally

```bash
pnpm install
pnpm dev
```

Open the URL printed by Vite (usually `http://localhost:5173`). The app loads Berlin by default on first visit.

### Scripts

| Command             | Description                                            |
| ------------------- | ------------------------------------------------------ |
| `pnpm dev`          | Start the development server.                          |
| `pnpm build`        | Type-check and create the production build in `dist/`. |
| `pnpm preview`      | Serve the production build locally.                    |
| `pnpm typecheck`    | Run the TypeScript compiler without emitting files.    |
| `pnpm lint`         | Run ESLint across the project.                         |
| `pnpm lint:fix`     | Run ESLint and apply automatic fixes.                  |
| `pnpm format`       | Format all project files with Prettier.                |
| `pnpm format:check` | Check formatting without changing files.               |
| `pnpm test`         | Run all tests once with Vitest.                        |
| `pnpm test:watch`   | Run tests in watch mode while developing.              |

## How it works

### Data flow

```text
Open-Meteo APIs
  → services/        fetch and typed API responses
  → lib/ mappers     convert API responses into domain models
  → hooks/           manage loading, success, error and cancellation
  → lib/ formatters  build view models with the selected units
  → features/        presentational components
```

API response types (`src/types/api.ts`) are kept separate from internal domain models (`src/types/weather.ts`). This isolates components from the external API shape and makes data handling easier to test.

### Location search

- Queries shorter than two characters stay idle.
- Input is debounced by 300 ms before calling the Open-Meteo Geocoding API.
- Starting a new search cancels the previous request with an `AbortController`, and stale responses are ignored.
- Results are mapped to the internal `Location` model and displayed as keyboard-accessible suggestion buttons.
- Escape or clicking outside dismisses the panel and returns focus to the search input.

### Units

- Weather is always requested in metric units (`temperature_unit=celsius`, `wind_speed_unit=kmh`, `precipitation_unit=mm`).
- The Units menu can switch between metric and imperial presets or change each unit separately (Celsius/Fahrenheit, km/h/mph, mm/in).
- Conversions happen in `src/lib/units.ts`.
- Selected units are saved to `localStorage` under `weather-now:units`. When loading, the stored value is validated; missing, malformed or inaccessible storage safely falls back to metric units.

### Forecast display

- Today's hourly list starts at the current hour in the location's local time. Following days include all 24 hours.
- Dates and times are parsed consistently and formatted with `Intl.DateTimeFormat` to avoid off-by-one day errors from the browser timezone.
- WMO weather codes are mapped to the app's eight condition icons in `src/lib/wmo.ts`.

### Error and edge cases

- Network or API failures show an error state with a Retry button.
- Incomplete daily or hourly entries from the API are skipped instead of breaking the UI.
- Searches with no matches show a clear empty state and keep the previous forecast out of the way.
- Local storage can be blocked by browser privacy settings; the app keeps working without persisting units.

## Accessibility and keyboard support

- Semantic landmarks and headings, labelled form controls, and descriptive accessible names.
- The Units and day selector menus follow menu semantics:
  - `Enter`, `Space` or arrow keys open the menu.
  - `ArrowDown`/`ArrowUp`, `Home` and `End` move focus between items.
  - `Escape` closes the menu and returns focus to the trigger.
  - `Tab` closes the menu and lets focus continue normally.
  - Clicking outside closes the menu.
- Search suggestions are reached with `Tab`; a screen-reader status announces the result count, and selecting a suggestion returns focus to the input.
- The scrollable hourly list is keyboard focusable and has a visible focus ring.
- Visible `:focus-visible` outlines on interactive elements.
- Animations respect `prefers-reduced-motion`.

## Testing

```bash
pnpm test      # run once
pnpm test:watch
```

The suite contains **9 test files and 75 tests**:

- Unit conversions and rounding, unit storage validation and fallback behaviour.
- Formatters for temperature, wind, precipitation, locations, dates and hours.
- API-to-domain mapping and view-model building for metric and imperial units.
- `useWeather`: loading, success, error, retry and request cancellation on location change.
- `useLocationSearch`: debounce, results, empty, error, stale response handling and reset.
- Component interactions: day selector, units menu and search form, including menu keyboard navigation and focus management.

Vitest is configured with `jsdom`, `pool: 'vmThreads'` and `maxWorkers: 2` so browser environments are reused between test files without exhausting memory on modest hardware.

## Deployment

The project builds to static files in `dist/`:

```bash
pnpm build
pnpm preview   # verify the production build locally
```

Open-Meteo does not require an API key, so there are no environment variables to configure. The app has no client-side routing, so no rewrite rules are needed.

- **Vercel / Netlify**: import the repository, use `pnpm build` as the build command and `dist` as the output directory. Both platforms detect Vite and pnpm automatically.
- **GitHub Pages**: works for project pages after setting Vite's `base` option to the repository name; Vercel or Netlify are simpler because they serve from the domain root.

Live demo: _add the deployed URL here._

## Technical decisions

- **Fetch API over an HTTP client**: the app only makes two simple GET requests, so a small `fetchJson` helper with an `ApiError` class is enough.
- **Client-side unit conversion**: weather is fetched once in metric units and converted in memory when units change, avoiding extra requests and keeping formatting deterministic.
- **Derived state over syncing effects**: the hooks compute loading/results from a request key instead of calling `setState` synchronously inside effects, which avoids stale flashes and satisfies the React hooks lint rules.
- **Small shared menu hook**: `useMenu` centralises open/close, outside click, focus entry/return and keyboard navigation for both dropdowns without adding a UI library.
- **Proportional architecture**: small components, no premature abstractions, and plain `useState` are enough for this app's size.

## AI collaboration

AI assistance was used as a mentor during planning, code reviews, testing guidance and documentation. Architecture decisions, implementation and verification were carried out iteratively alongside it.

## Credits

- Challenge and design: [Frontend Mentor](https://www.frontendmentor.io/challenges/weather-app-K1FhddVm49)
- Weather data: [Open-Meteo](https://open-meteo.com/)
- Fonts: [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque)

## Author

- GitHub: [@juanfeoru](https://github.com/juanfeoru)
