import { useEffect, useRef, useState } from 'react';
import Highlight from '../utils/highlight';

// Tailwind can only see complete class names, so the accent colours are
// mapped explicitly instead of being built as `bg-${color}`.
const accents = {
  blue: 'bg-blue-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  lime: 'bg-lime-500',
  indigo: 'bg-indigo-500',
  red: 'bg-red-500',
  green: 'bg-green-500',
  pink: 'bg-pink-500',
};

export default function IdiomCard({
  en,
  fa,
  meaning,
  examples = [],
  accent = 'blue',
  query = '',
  badge = null,
  matchNote = '',
  frontNote = '',
  selected = false,
}) {
  const [flipped, setFlipped] = useState(false); // tap/keyboard flip state; hover flips via CSS
  const [highlighted, setHighlighted] = useState(false); // temporary ring after a search jump
  const cardRef = useRef(null);
  const bg = accents[accent] || accents.blue;
  const sentences = Array.isArray(examples) ? examples : [examples].filter(Boolean);

  // Bring the card opened from search into view, then fade its highlight out.
  useEffect(() => {
    if (!selected) return undefined;
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setHighlighted(true);
    const timer = setTimeout(() => setHighlighted(false), 3000);
    return () => clearTimeout(timer);
  }, [selected]);

  const toggle = () => setFlipped((prev) => !prev);

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  };

  const speak = (event) => {
    event.stopPropagation();
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const utterance = new SpeechSynthesisUtterance(en);
    utterance.lang = 'en-US';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    // Outer card: the ring fades out after `highlighted` is cleared.
    <div
      ref={cardRef}
      className={`w-full max-w-xs mx-auto bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition-all duration-700 ring-4 ring-offset-2 ${
        highlighted ? 'ring-yellow-400 scale-105' : 'ring-transparent'
      }`}
    >
      {/* `h-56` (14rem) overrides the `.flip` height set in tailwind.css on all screen sizes. */}
      <div
        className={`flip h-56 ${flipped ? 'flipped' : ''}`}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${en} — click to see the Persian translation`}
        onClick={toggle}
        onKeyDown={handleKeyDown}
      >
        <div className="flip-inner relative w-full h-full">
          <div className="flip-front absolute w-full h-full bg-white shadow-lg rounded-xl flex flex-col items-center justify-center p-4 text-base font-bold text-center leading-tight text-gray-800">
            {badge && (
              <span className="mb-2 rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-semibold text-gray-500">
                {badge}
              </span>
            )}
            <span className="text-lg">
              <Highlight text={en} query={query} />
            </span>
            {frontNote && (
              <p className="mt-3 px-2 text-[11px] font-normal leading-snug text-gray-500">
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
            <p className="text-xs mb-1 opacity-90">
              <Highlight text={meaning} query={query} />
            </p>
            <ul className="w-full mt-1 space-y-1 text-[11px] leading-tight italic opacity-95">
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
          className="bg-yellow-400 text-black px-3 py-1 rounded text-xs font-semibold hover:bg-yellow-500 transition-colors"
        >
          🔊 تلفظ
        </button>
      </div>
      {matchNote && (
        <p className="mt-2 px-1 text-[11px] leading-snug text-center text-gray-500">
          <span className="font-semibold text-gray-600">matched: </span>
          <Highlight text={matchNote} query={query} />
        </p>
      )}
    </div>
  );
}
