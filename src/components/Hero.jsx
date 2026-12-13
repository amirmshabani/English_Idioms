// Home page intro banner. Vertical padding is smaller on mobile to save space.
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-base-soft via-base to-base border-b border-line py-10 md:py-16 px-4">
      {/* Soft gold glow behind the heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-64 bg-[radial-gradient(60%_60%_at_50%_50%,rgb(var(--c-accent)/0.16),transparent_70%)]"
      />
      <div className="relative max-w-6xl mx-auto text-center animate-rise-in">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
          <span className="heading-gold inline-block leading-normal">
            English Idioms
          </span>{" "}
          <span>📖</span>
        </h2>
        <h1 className="text-ink-muted text-sm md:text-xl max-w-2xl mx-auto leading-relaxed">
          Learn common English idioms with Persian meanings, real example
          sentences and audio pronunciation. Choose a category below and start
          learning.
        </h1>
      </div>
    </section>
  );
}
