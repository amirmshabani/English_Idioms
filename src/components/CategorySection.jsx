import { useLocation } from 'react-router-dom';
import IdiomGrid from './IdiomGrid';
import { useApprovedIdioms } from '../context/IdiomsContext';

/**
 * Page header + card grid for one idiom category.
 */
export default function CategorySection({ category }) {
  // Phrase passed by the header search link via router state, used to highlight one card.
  const selectedIdiom = useLocation().state?.selectedIdiom;
  // Approved user submissions belonging to this category, shown after the static ones.
  const approved = useApprovedIdioms(category?.id);

  if (!category) return null;

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 pt-8 pb-2">
        <h1 className="text-3xl font-bold text-ink text-center tracking-tight">
          {category.emoji} {category.title} Idioms
        </h1>
        <p className="text-ink-muted text-center mt-2 max-w-2xl mx-auto leading-relaxed">
          {category.description} Flip each card to see the Persian translation, meaning and an
          example.
        </p>
      </div>

      <IdiomGrid
        items={[...category.items, ...approved]}
        accent={category.accent}
        selectedIdiom={selectedIdiom}
      />
    </>
  );
}
