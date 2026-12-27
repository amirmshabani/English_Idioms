import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { categories } from '../data/idioms';
import HeaderSearch from './HeaderSearch';
// Auth state lets the header show a logout control when logged in.
import { useAuth } from '../context/AuthContext';

const navLinkClass = ({ isActive }) =>
  `no-underline transition-colors duration-200 ${
    isActive
      ? 'text-accent font-semibold'
      : 'text-ink-muted hover:text-accent focus-visible:text-accent'
  }`;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const { pathname } = useLocation();
  // Session flag and logout action from Supabase auth context.
  const { isLoggedIn, logout } = useAuth();

  // Reset both menus whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setCategoriesOpen(false);
  }, [pathname]);

  // Close the dropdown on an outside click or the Escape key.
  useEffect(() => {
    if (!categoriesOpen) return undefined;
    const close = () => setCategoriesOpen(false);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('click', close);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', close);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [categoriesOpen]);

  return (
    <header className="bg-base-soft/85 backdrop-blur-xl border-b border-line shadow-card fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center flex-wrap gap-x-4 gap-y-3">
        <h1 className="text-2xl font-bold tracking-tight">
          <Link
            to="/"
            className="text-ink no-underline transition-colors hover:text-accent"
          >
            English Idioms 📖
          </Link>
        </h1>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="md:hidden focus:outline-none text-2xl leading-none text-ink-muted hover:text-accent transition-colors"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } md:flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mt-4 md:mt-0 w-full md:w-auto md:ml-auto order-2 md:order-none relative text-center md:text-left`}
        >
          <NavLink to="/" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>

          <div className="relative">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setCategoriesOpen((open) => !open);
              }}
              className="text-ink-muted hover:text-accent transition-colors no-underline focus:outline-none"
              aria-expanded={categoriesOpen}
              aria-haspopup="true"
            >
              Categories <span className="text-xs">▾</span>
            </button>

            <div
              className={`${
                categoriesOpen ? 'block' : 'hidden'
              } absolute left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 mt-2 w-48 rounded-xl bg-surface border border-line shadow-card-hover z-10 overflow-hidden`}
            >
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={category.path}
                  onClick={() => {
                    setCategoriesOpen(false);
                    setMenuOpen(false);
                  }}
                  className={`flex justify-between items-center px-4 py-2 font-semibold bg-surface text-ink transition-colors ${category.card.hover}`}
                >
                  {category.title}
                  <span
                    className={`w-3.5 h-3.5 inline-block rounded-sm ${category.card.dot}`}
                  ></span>
                </Link>
              ))}
            </div>
          </div>

          <NavLink to="/about" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
          {/* Log out instead of auth links once a Supabase session exists. */}
          {isLoggedIn ? (
            <>
              <NavLink to="/dashboard" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Dashboard
              </NavLink>
              <button
                type="button"
                onClick={() => {
                  // Ignore logout failures (e.g. Supabase not configured) so the header never errors.
                  logout().catch(() => {});
                  setMenuOpen(false);
                }}
                className="text-ink-muted hover:text-accent transition-colors no-underline focus:outline-none"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Log in
              </NavLink>
              <NavLink to="/signup" className={navLinkClass} onClick={() => setMenuOpen(false)}>
                Sign up
              </NavLink>
            </>
          )}
        </nav>

        <HeaderSearch className="order-1 w-full md:order-none lg:w-64" />
      </div>
    </header>
  );
}
