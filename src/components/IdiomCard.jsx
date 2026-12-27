import { useEffect, useRef, useState } from "react";
import Highlight from "../utils/highlight";

// Added: localStorage key used to persist saved idioms.
const SAVED_KEY = "english-idioms:saved-idioms";

// Tailwind can only see complete class names, so the accent colours are
// mapped explicitly instead of being built as `bg-${color}`.
// Each back face is a deep gradient so white text stays high-contrast.
const accents = {
  blue: "bg-gradient-to-br from-blue-700 to-blue-950",
  amber: "bg-gradient-to-br from-amber-700 to-amber-950",
  rose: "bg-gradient-to-br from-rose-700 to-rose-950",
  lime: "bg-gradient-to-br from-lime-700 to-lime-950",
  indigo: "bg-gradient-to-br from-indigo-700 to-indigo-950",
  red: "bg-gradient-to-br from-red-700 to-red-950",
  green: "bg-gradient-to-br from-green-700 to-green-950",
  pink: "bg-gradient-to-br from-pink-700 to-pink-950",
};

export default function IdiomCard({
  en,
  fa,
  meaning,
  examples = [],
  example = "",
  accent = "blue",
  query = "",
  badge = null,
  matchNote = "",
  frontNote = "",
  selected = false,
}) {
  const [flipped, setFlipped] = useState(false); // tap/keyboard flip state; hover flips via CSS
  const [highlighted, setHighlighted] = useState(false); // temporary ring after a search jump
  const cardRef = useRef(null);
  // Added: whether this card is saved, loaded from localStorage on mount.
  const [saved, setSaved] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      const list = JSON.parse(window.localStorage.getItem(SAVED_KEY) || "[]");
      return Array.isArray(list) && list.includes(en);
    } catch {
      return false;
    }
  });
  const bg = accents[accent] || accents.blue;
  const sentences = (Array.isArray(examples) ? examples : [examples])
    .filter(Boolean)
    .concat(example ? [example] : []);

  // Bring the card opened from search into view, then fade its highlight out.
  useEffect(() => {
    if (!selected) return undefined;
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setHighlighted(true);
    const timer = setTimeout(() => setHighlighted(false), 3000);
    return () => clearTimeout(timer);
  }, [selected]);

  const toggle = () => setFlipped((prev) => !prev);

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  };

  // Added: toggle saved state and persist the updated saved list in localStorage.
  const toggleSaved = (event) => {
    event.stopPropagation();
    setSaved((prev) => {
      let list = [];
      try {
        const parsed = JSON.parse(window.localStorage.getItem(SAVED_KEY) || "[]");
        if (Array.isArray(parsed)) list = parsed;
      } catch {
        list = [];
      }
      const next = prev
        ? list.filter((item) => item !== en)
        : list.includes(en)
          ? list
          : [...list, en];
      try {
        window.localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage failures; the toggle still works for this visit.
      }
      return !prev;
    });
  };

  const speak = (event) => {
    event.stopPropagation();
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const utterance = new SpeechSynthesisUtterance(en);
    utterance.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    // Outer card: the ring fades out after `highlighted` is cleared.
    <div
      ref={cardRef}
      className={`w-full max-w-xs mx-auto bg-surface border border-line shadow-card rounded-2xl overflow-hidden hover:scale-[1.03] hover:shadow-card-hover transition-all duration-500 ring-4 ring-offset-2 ring-offset-base ${
        highlighted ? "ring-accent scale-[1.03]" : "ring-transparent"
      }`}
    >
      {/* `h-56` (14rem) overrides the `.flip` height set in tailwind.css on all screen sizes. */}
      <div
        className={`flip h-56 ${flipped ? "flipped" : ""}`}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${en} — click to see the Persian translation`}
        onClick={toggle}
        onKeyDown={handleKeyDown}
      >
        <div className="flip-inner relative w-full h-full">
          <div dir="ltr" lang="en" className="flip-front absolute w-full h-full bg-gradient-to-br from-surface-2 to-surface shadow-lg rounded-xl flex flex-col items-center justify-center p-4 text-base font-bold text-center leading-tight text-white">
            {badge && (
              <span className="mb-2 rounded-full bg-surface-3 border border-line px-2.5 py-0.5 text-[11px] font-semibold">
                {badge}
              </span>
            )}
            <span className="text-base sm:text-lg leading-snug !text-white">
              <Highlight text={en} query={query} />
            </span>
            {frontNote && (
              <p className="mt-3 px-2 text-[11px] font-normal leading-snug text-white/80">
                <Highlight text={frontNote} query={query} />
              </p>
            )}
          </div>
          <div
            className={`flip-back absolute w-full h-full ${bg} text-white shadow-lg rounded-xl flex flex-col items-center justify-center p-3 rtl overflow-y-auto`}
          >
            <p className="font-semibold text-lg mb-1">
              <Highlight text={fa} query={query} />
            </p>
            <p className="text-xs mb-1 text-white/80">
              <Highlight text={meaning} query={query} />
            </p>
            <ul dir="ltr" lang="en" className="w-full mt-1 space-y-1 text-[11px] leading-tight italic text-white/90 text-left">
              {sentences.map((sentence) => (
                <li key={sentence}>
                  • <Highlight text={sentence} query={query} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {/* Added: flex row with gap so the save button sits right next to the pronunciation button. */}
      <div className="flex justify-center items-center gap-2 mt-2">
        <button
          type="button"
          dir="ltr"
          onClick={speak}
          className="btn-accent px-3 py-1.5 rounded-lg text-xs"
        >
          🔊 تلفظ
        </button>
        {/* Added: white bookmark save button beside the pronunciation button. */}
        <button
          type="button"
          onClick={toggleSaved}
          aria-label={saved ? "Remove from saved idioms" : "Save idiom"}
          aria-pressed={saved}
          title={saved ? "Remove from saved" : "Save"}
          className="btn-accent px-3 py-1.5 rounded-lg text-xs !text-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill={saved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
          </svg>
        </button>
      </div>
      {matchNote && (
        <p className="mt-2 px-1 text-[11px] leading-snug text-center text-ink-dim">
          <span className="font-semibold text-ink-muted">matched: </span>
          <Highlight text={matchNote} query={query} />
        </p>
      )}
    </div>
  );
}
