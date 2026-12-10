// Home page intro banner. Vertical padding is smaller on mobile to save space.
export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-indigo-50 via-indigo-50 to-white border-b border-indigo-100 py-8 md:py-12 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-indigo-700 mb-3">
          English Idioms 📖
        </h2>
        <h1 className="text-indigo-600 text-sm md:text-xl max-w-2xl mx-auto">
          Learn common English idioms with Persian meanings, real example
          sentences and audio pronunciation. Choose a category below and start
          learning.
        </h1>
      </div>
    </section>
  );
}
