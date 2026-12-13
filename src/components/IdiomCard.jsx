import { useEffect, useRef, useState } from "react";
import Highlight from "../utils/highlight";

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
  const bg = accents[accent] || accents.blue;
  const sentences = Array.isArray(examples)
    ? examples
    : [examples].filter(Boolean);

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
          <div className="flip-front absolute w-full h-full bg-gradient-to-br from-surface-2 to-surface shadow-lg rounded-xl flex flex-col items-center justify-center p-4 text-base font-bold text-center leading-tight text-white">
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
            <ul className="w-full mt-1 space-y-1 text-[11px] leading-tight italic text-white/90">
              {sentences.map((sentence) => (
                <li key={sentence}>
                  • <Highlight text={sentence} query={query} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-2">
        <button
          type="button"
          onClick={speak}
          className="btn-accent px-3 py-1.5 rounded-lg text-xs"
        >
          🔊 تلفظ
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
