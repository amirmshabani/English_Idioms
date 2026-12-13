import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <section className="max-w-4xl mx-4 sm:mx-auto surface-card surface-lift p-6 sm:p-8 my-10">
      <h2 className="text-2xl font-bold text-ink mb-4 text-center tracking-tight">
        Welcome to English Idioms
      </h2>
      <p className="text-ink-muted leading-relaxed mb-6 text-center">
        This website was created to help language learners find common English idioms more
        easily. It presents idioms grouped into categories such as daily life, business, love
        and lovely moments, and travel. Each entry includes the English idiom in bold, its
        Persian translation below, a clear explanation of the meaning, and a real example
        sentence so you can hear how it is used in context.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-surface-2 border border-line p-5 rounded-xl">
          <h3 className="font-bold text-ink mb-2">What is this site for?</h3>
          <ul className="list-disc pl-5 space-y-2 text-ink-muted">
            <li>Common English idioms with Persian translations and meanings.</li>
            <li>Real example sentences showing how each idiom is used.</li>
            <li>Organized by category: Daily Life, Business, Lovely, Travel.</li>
            <li>A pronunciation button plays the audio for each idiom.</li>
            <li>Interactive flip cards that reveal the Persian side on hover or click.</li>
          </ul>
        </div>

        <div className="bg-surface-2 border border-line p-5 rounded-xl">
          <h3 className="font-bold text-ink mb-2">Why learn together?</h3>
          <ul className="list-disc pl-5 space-y-2 text-ink-muted">
            <li>Learn English naturally through familiar examples.</li>
            <li>Supports both English speakers and Persian learners.</li>
            <li>Each card doubles as a visual memory aid (flip animation).</li>
            <li>Free resources — no signup required.</li>
          </ul>
        </div>

        <div className="bg-surface-2 border border-line p-5 rounded-xl">
          <h3 className="font-bold text-ink mb-2">Our team</h3>
          <ul className="list-disc pl-5 space-y-2 text-ink-muted">
            <li>
              <strong className="text-ink">Amirmohamad Shabani</strong> — Developer
            </li>
            <li>
              <strong className="text-ink">Mahshid Faizy</strong> — Teacher
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 text-center text-ink-dim italic">
        Explore every category →{' '}
        <Link to="/daily-life" className="text-accent not-italic hover:text-accent-strong transition-colors">
          start with Daily Life
        </Link>{' '}
        and flip a card to hear it pronounced with the 🔊 button.
      </div>
    </section>
  );
}
