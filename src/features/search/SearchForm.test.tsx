import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { SearchForm } from '@/features/search/SearchForm';
import type { LocationSearchState } from '@/types/search';
import type { Location } from '@/types/weather';

const BERLIN: Location = {
  id: 2950159,
  name: 'Berlin',
  latitude: 52.52437,
  longitude: 13.41053,
  country: 'Germany',
  admin1: 'State of Berlin',
};

const PARIS: Location = {
  id: 2988507,
  name: 'Paris',
  latitude: 48.8566,
  longitude: 2.3522,
  country: 'France',
  admin1: 'Île-de-France',
};

const RESULTS: LocationSearchState = { status: 'results', results: [BERLIN, PARIS] };

interface RenderSearchFormOptions {
  query?: string;
  searchState?: LocationSearchState;
}

function renderSearchForm({
  query = 'ber',
  searchState = { status: 'idle' },
}: RenderSearchFormOptions = {}) {
  const onQueryChange = vi.fn();
  const onSubmit = vi.fn();
  const onSelectLocation = vi.fn();
  const onDismiss = vi.fn();

  render(
    <SearchForm
      query={query}
      onQueryChange={onQueryChange}
      onSubmit={onSubmit}
      searchState={searchState}
      onSelectLocation={onSelectLocation}
      onDismiss={onDismiss}
    />,
  );

  return {
    input: screen.getByRole('searchbox', { name: 'Search for a place' }),
    submitButton: screen.getByRole('button', { name: 'Search' }),
    onQueryChange,
    onSubmit,
    onSelectLocation,
    onDismiss,
  };
}

describe('SearchForm', () => {
  it('calls onQueryChange when the user types', async () => {
    const user = userEvent.setup();
    const { input, onQueryChange } = renderSearchForm({ query: 'ber' });

    await user.type(input, 'l');

    expect(onQueryChange).toHaveBeenCalledWith('berl');
  });

  it('submits the form with the Search button', async () => {
    const user = userEvent.setup();
    const { submitButton, onSubmit } = renderSearchForm({ query: 'berlin' });

    await user.click(submitButton);

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('submits the form with Enter in the input', async () => {
    const user = userEvent.setup();
    const { input, onSubmit } = renderSearchForm({ query: 'berlin' });

    await user.type(input, '{Enter}');

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('shows no panel while idle', () => {
    renderSearchForm();

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.queryByRole('list', { name: 'Location suggestions' })).not.toBeInTheDocument();
  });

  it('shows the searching status', () => {
    renderSearchForm({ searchState: { status: 'searching' } });

    expect(screen.getByRole('status')).toHaveTextContent('Search in progress');
    expect(screen.queryByRole('list', { name: 'Location suggestions' })).not.toBeInTheDocument();
  });

  it('lists suggestions with an accessible count', () => {
    renderSearchForm({ searchState: RESULTS });

    expect(screen.getByRole('status')).toHaveTextContent(
      '2 suggestions found. Press Tab to review.',
    );
    expect(
      screen.getByRole('button', { name: 'Berlin, State of Berlin, Germany' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Paris, Île-de-France, France' }),
    ).toBeInTheDocument();
  });

  it('selects a suggestion and returns focus to the input', async () => {
    const user = userEvent.setup();
    const { input, onSelectLocation } = renderSearchForm({ searchState: RESULTS });

    await user.click(screen.getByRole('button', { name: 'Berlin, State of Berlin, Germany' }));

    expect(onSelectLocation).toHaveBeenCalledTimes(1);
    expect(onSelectLocation).toHaveBeenCalledWith(BERLIN);
    expect(input).toHaveFocus();
  });

  it('shows an error message when the search fails', () => {
    renderSearchForm({ searchState: { status: 'error' } });

    expect(screen.getByRole('alert')).toHaveTextContent(
      'We couldn’t search for places right now. Please try again.',
    );
  });

  it('dismisses with Escape and returns focus to the input', async () => {
    const user = userEvent.setup();
    const { input, onDismiss } = renderSearchForm({ searchState: RESULTS });

    input.focus();
    await user.keyboard('{Escape}');

    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(input).toHaveFocus();
  });

  it('dismisses when clicking outside and ignores clicks inside the form', async () => {
    const user = userEvent.setup();
    const { input, onDismiss } = renderSearchForm({ searchState: RESULTS });

    await user.click(input);
    expect(onDismiss).not.toHaveBeenCalled();

    await user.click(document.body);
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
