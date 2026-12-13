import { Link } from 'react-router-dom';
import IdiomCard from './IdiomCard';
import { popularIdioms } from '../data/idioms';

export default function PopularIdioms() {
  return (
    <section className="py-10 px-4 bg-base-soft border-y border-line">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-8">
          <h3 className="text-xl font-bold text-ink tracking-tight">Popular Idioms</h3>
          <Link
            to="/daily-life"
            className="text-sm text-accent hover:text-accent-strong transition-colors"
          >
            See all →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {popularIdioms.map((item) => (
            <IdiomCard
              key={item.en}
              en={item.en}
              fa={item.fa}
              meaning={item.meaning}
              examples={item.examples}
              accent={item.accent}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
