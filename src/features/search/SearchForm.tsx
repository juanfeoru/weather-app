import searchIcon from '@/assets/images/icon-search.svg';

export function SearchForm() {
  return (
    <form
      role="search"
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
          id="location-search"
          name="location"
          type="search"
          placeholder="Search for a place..."
          autoComplete="off"
          className="h-14 w-full rounded-xl bg-neutral-800 pr-5 pl-13 text-base text-neutral-0 transition-colors placeholder:text-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0 md:text-lg"
        />
      </div>

      <button
        type="submit"
        className="h-14 rounded-xl bg-blue-500 px-7 text-base font-medium text-neutral-0 transition-colors hover:bg-blue-500/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-0 md:text-lg"
      >
        Search
      </button>
    </form>
  );
}
