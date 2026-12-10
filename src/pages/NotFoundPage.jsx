export default function NotFoundPage() {
  return (
    <section className="max-w-xl mx-auto my-12 px-4 text-center">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Not Found</h2>
      <p className="text-gray-600">The category you're looking for doesn't exist.</p>
      <div className="mt-8">
        <Link to="/" className="text-blue-600 hover:underline">
          ← Back to Home
        </Link>
      </div>
    </section>
  );
}