import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-base-soft border-t border-line text-ink-muted mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between text-center md:text-right gap-4">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <p className="text-sm">
            © {year} English Idioms. تمامی حقوق محفوظ است.
          </p>
          <nav className="flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="text-ink-muted hover:text-accent no-underline transition-colors"
            >
              خانه
            </Link>
            <Link
              to="/about"
              className="text-ink-muted hover:text-accent no-underline transition-colors"
            >
              درباره ما
            </Link>
            <Link
              to="/contact"
              className="text-ink-muted hover:text-accent no-underline transition-colors"
            >
              تماس با ما
            </Link>
            <a
              href="https://t.me/EnglishIdiomsAdmin"
              className="text-ink-muted hover:text-accent no-underline transition-colors"
            >
              Telegram
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2 text-sm">
          ساختهٔ
          <a
            href="http://amirmshabani.ir/"
            className="font-bold text-ink hover:text-accent transition-colors"
          >
            amirmshabani
          </a>
        </div>
      </div>
    </footer>
  );
}
