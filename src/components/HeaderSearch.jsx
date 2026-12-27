import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { searchIdioms } from '../data/search';
import Highlight from '../utils/highlight';
import { useApprovedIdioms } from '../context/IdiomsContext';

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
  // Approved user submissions are searchable alongside the static idioms.
  const approved = useApprovedIdioms();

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
      setResults(searchIdioms(trimmed, { extra: approved }).slice(0, MAX_RESULTS));
      setSearched(true);
      setOpen(true);
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query, approved]);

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
          className="pointer-events-none absolute right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-dim peer-focus:text-accent transition-colors"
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
          placeholder="جستجوی اصطلاح…"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls="header-search-results"
          aria-autocomplete="list"
          className="peer w-full rounded-full border border-line-strong bg-surface-2 py-2 pr-10 pl-4 text-right text-sm text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] placeholder:text-ink-dim outline-none transition duration-200 hover:border-accent/40 focus:border-accent/70 focus:bg-surface-3 focus:shadow-[0_0_22px_-8px_rgb(var(--c-accent)/0.55)] focus:ring-1 focus:ring-accent/40"
        />
      </form>

      {showPanel && (
        <div
          id="header-search-results"
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[60vh] overflow-y-auto rounded-2xl border border-line-strong bg-surface-2/95 p-1.5 shadow-card-hover backdrop-blur-xl"
        >
          {results.length > 0 ? (
            results.map((item) => (
              <Link
                key={`${item.categoryId}-${item.en}`}
                to={item.categoryPath}
                state={{ selectedIdiom: item.en }}
                role="option"
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2 no-underline transition-colors hover:bg-accent/10 focus:bg-accent/10 focus:outline-none"
              >
                <span className="line-clamp-2 text-sm font-semibold text-ink">
                  <Highlight text={item.en} query={trimmed} />
                </span>
                <span className="mt-0.5 block truncate text-[11px] text-ink-dim">
                  {item.categoryEmoji} {item.categoryTitle} · {item.fa}
                </span>
              </Link>
            ))
          ) : (
            <p className="px-3 py-3 text-center text-sm text-ink-muted">
              نتیجه‌ای برای «{trimmed}» پیدا نشد.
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
