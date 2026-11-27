import { Header } from '../components/Header';

export default function Hero() {
  return (
    <section className="py-10 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center py-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-3">English Idioms 📖</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Learn common English idioms with Persian translations, meanings, real examples and audio pronunciation. Choose a category below and start learning.
        </p>
      </div>
    </section>
  );
}
