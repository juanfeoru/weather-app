import { useEffect, useRef } from 'react';

import loadingIcon from '@/assets/images/icon-loading.svg';
import searchIcon from '@/assets/images/icon-search.svg';
import { formatLocationSuggestion } from '@/lib/format';
import type { LocationSearchState } from '@/types/search';
import type { Location } from '@/types/weather';

const SUGGESTION_CLASSES =
  'w-full rounded-lg border border-transparent px-2 py-1.5 text-left text-base leading-6 text-neutral-0 transition-colors hover:border-neutral-600 hover:bg-neutral-700 focus-visible:border-neutral-600 focus-visible:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0';

interface SearchFormProps {
  query: string;
  onQueryChange: (query: string) => void;
  onSubmit: () => void;
  searchState: LocationSearchState;
  onSelectLocation: (location: Location) => void;
  onDismiss: () => void;
}

export function SearchForm({
  query,
  onQueryChange,
  onSubmit,
  searchState,
  onSelectLocation,
  onDismiss,
}: SearchFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const showPanel =
    searchState.status === 'searching' ||
    searchState.status === 'results' ||
    searchState.status === 'error';

  useEffect(() => {
    if (!showPanel) return;

    function handlePointerDown(event: PointerEvent) {
      if (!(event.target instanceof Node) || !formRef.current?.contains(event.target)) {
        onDismiss();
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;

      event.preventDefault();
      onDismiss();
      inputRef.current?.focus();
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showPanel, onDismiss]);

  function handleSelectLocation(location: Location) {
    onSelectLocation(location);
    inputRef.current?.focus();
  }

  return (
    <form
      ref={formRef}
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="mx-auto flex w-full max-w-164 flex-col gap-3 md:flex-row md:gap-4"
    >
      <div className="relative flex-1">
        <img
          src={searchIcon}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2"
        />
        <label htmlFor="location-search" className="sr-only">
          Search for a place
        </label>
        <input
          ref={inputRef}
          id="location-search"
          name="location"
          type="search"
          placeholder="Search for a place..."
          autoComplete="off"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="h-14 w-full rounded-xl bg-neutral-800 pr-5 pl-13 text-lg text-neutral-0 transition-colors placeholder:text-neutral-300 hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0"
        />

        {showPanel && (
          <div
            className={`absolute top-full right-0 left-0 z-30 rounded-xl bg-neutral-800 ${
              searchState.status === 'searching' ? 'mt-3.5' : 'mt-2.5'
            }`}
          >
            {searchState.status === 'searching' && (
              <div role="status" className="flex items-center gap-2.5 p-4 text-base text-neutral-0">
                <img
                  src={loadingIcon}
                  alt=""
                  aria-hidden="true"
                  className="size-4 animate-spin motion-reduce:animate-none"
                />
                Search in progress
              </div>
            )}

            {searchState.status === 'results' && (
              <>
                <p role="status" className="sr-only">
                  {searchState.results.length}{' '}
                  {searchState.results.length === 1 ? 'suggestion' : 'suggestions'} found. Press Tab
                  to review.
                </p>
                <ul aria-label="Location suggestions" className="flex flex-col gap-1 p-2">
                  {searchState.results.map((location) => (
                    <li key={location.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectLocation(location)}
                        className={SUGGESTION_CLASSES}
                      >
                        {formatLocationSuggestion(location)}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {searchState.status === 'error' && (
              <p role="alert" className="p-4 text-base text-neutral-0">
                We couldn’t search for places right now. Please try again.
              </p>
            )}
          </div>
        )}
      </div>

      <button
        type="submit"
        className="h-14 rounded-xl bg-blue-500 px-7 text-lg font-medium text-neutral-0 transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        Search
      </button>
    </form>
  );
}
