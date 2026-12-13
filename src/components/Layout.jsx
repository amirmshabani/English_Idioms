import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';

// Shared chrome for every page. The header is fixed, so the main area gets
// top padding to stop content sliding underneath it.
export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Keep the document title in sync with the current route.
  useEffect(() => {
    const slug = pathname.replace(/^\/|\/$/g, '');
    const title = slug
      ? `${slug
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ')} — English Idioms 📖`
      : 'English Idioms 📖';
    document.title = title;
  }, [pathname]);

  return (
    <div className="bg-base text-ink flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-32 md:pt-32 lg:pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
