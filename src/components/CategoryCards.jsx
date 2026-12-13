import { Link } from 'react-router-dom';
import { categories } from '../data/idioms';

// Category tiles linking to each category page.
export default function CategoryCards() {
  return (
    <section className="py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-xl font-bold text-ink mb-6 text-center tracking-tight">
          Choose a Category
        </h3>
        {/* Two columns on mobile; wider screens keep the centred, wrapping layout. */}
        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-center sm:gap-6 max-w-5xl mx-auto">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={category.path}
              className={`group block w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] max-w-xs mx-auto p-4 sm:p-6 bg-surface rounded-2xl border shadow-card text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover hover:border-line-strong ${category.card.border}`}
            >
              <span
                className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center text-xl transition-transform duration-300 group-hover:scale-110 ${category.card.badge}`}
              >
                {category.emoji}
              </span>
              <h4 className={`font-bold ${category.card.title}`}>{category.title}</h4>
              <p className="text-xs text-ink-muted mt-2">{category.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
