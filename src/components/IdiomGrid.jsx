import IdiomCard from './IdiomCard';

/**
 * Renders a responsive grid of flip cards for a category page.
 * `selectedIdiom` is the English phrase to highlight (set when arriving from search).
 */
export default function IdiomGrid({ items, accent, selectedIdiom }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 p-4 sm:p-6 w-full max-w-6xl mx-auto">
      {items.map((item) => (
        <IdiomCard
          key={item.en}
          en={item.en}
          fa={item.fa}
          meaning={item.meaning}
          examples={item.examples}
          accent={item.accent || accent}
          selected={item.en === selectedIdiom}
        />
      ))}
    </div>
  );
}
