import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { searchIdioms } from '../data/search';
import Highlight from '../utils/highlight';

const MAX_RESULTS = 6;
const DEBOUNCE_MS = 250;

/**
 * Live search box for the header. It filters the existing idiom index as the
 * user types and shows the closest matches in a glass dropdown; clicking one
 * opens the category page the idiom belongs to.
 */
export default function HeaderSearch({ className = '' }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false); // a search has produced results for the current query
  const [open, setOpen] = useState(false); // dropdown visibility (combined with `searched` below)
  const rootRef = useRef(null);
  const inputRef = useRef(null);

  // Live search, debounced so every keystroke does not re-filter the index.
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setSearched(false);
      setOpen(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setResults(searchIdioms(trimmed).slice(0, MAX_RESULTS));
      setSearched(true);
      setOpen(true);
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  // Close the dropdown on an outside click or the Escape key.
  useEffect(() => {
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      inputRef.current?.blur();
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // The dropdown is shown only when it is open and has results for the current query.
  const showPanel = open && searched;
  const trimmed = query.trim();

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <form role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="header-search" className="sr-only">
          Search idioms
        </label>
        <svg
          className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-cyan-200"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.6-3.6" />
        </svg>
        <input
          id="header-search"
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => {
            if (searched) setOpen(true);
          }}
          placeholder="Search idioms…"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls="header-search-results"
          aria-autocomplete="list"
          className="w-full rounded-full border border-white/30 bg-white/10 py-2 pl-10 pr-4 text-left text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_14px_rgba(59,130,246,0.4)] backdrop-blur-md placeholder-white/60 outline-none transition focus:border-cyan-300/80 focus:bg-white/15 focus:shadow-[0_0_22px_rgba(34,211,238,0.55)] focus:ring-1 focus:ring-cyan-300/70"
        />
      </form>

      {showPanel && (
        <div
          id="header-search-results"
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[60vh] overflow-y-auto rounded-2xl border border-cyan-300/30 bg-blue-950/75 p-1.5 shadow-[0_0_28px_rgba(34,211,238,0.3)] backdrop-blur-xl"
        >
          {results.length > 0 ? (
            results.map((item) => (
              <Link
                key={`${item.categoryId}-${item.en}`}
                to={item.categoryPath}
                state={{ selectedIdiom: item.en }}
                role="option"
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2 no-underline transition-colors hover:bg-cyan-300/15 focus:bg-cyan-300/15 focus:outline-none"
              >
                <span className="line-clamp-2 text-sm font-semibold text-white">
                  <Highlight text={item.en} query={trimmed} />
                </span>
                <span className="mt-0.5 block truncate text-[11px] text-cyan-100/70">
                  {item.categoryEmoji} {item.categoryTitle} · {item.fa}
                </span>
              </Link>
            ))
          ) : (
            <p className="px-3 py-3 text-center text-sm text-cyan-100/80">
              No matches for “{trimmed}”.
            </p>
          )}
        </div>
      )}

      <p className="sr-only" role="status" aria-live="polite">
        {showPanel
          ? `${results.length} ${results.length === 1 ? 'match' : 'matches'} for ${trimmed}.`
          : ''}
      </p>
    </div>
  );
}
