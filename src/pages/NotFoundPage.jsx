import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="max-w-xl mx-auto my-12 px-4 text-center">
      <h2 className="text-2xl font-bold text-ink mb-4 tracking-tight">Not Found</h2>
      <p className="text-ink-muted">The category you're looking for doesn't exist.</p>
      <div className="mt-8">
        <Link to="/" className="btn-accent px-5 py-2.5 inline-flex no-underline">
          ← Back to Home
        </Link>
      </div>
    </section>
  );
}
