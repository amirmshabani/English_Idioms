import { useState } from 'react';

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-blue-600 text-white shadow-lg fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center flex-wrap">
        <a href="./index.html" className="text-white no-underline font-medium hover:text-yellow-300 transition-colors">
          English Idioms 📖
        </a>

        {/* Hamburger menu on mobile */}
        <button onClick={() => setOpen(!open)} className="hamburger ml-3 focus:outline-none relative group">
          <span className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:rotate-90">
            {!open ? '🏠' : '☰'}
          </span>
        </button>

        {/* Categories dropdown */}
        <nav className="flex flex-wrap items-center gap-4 mt-2 md:mt-0 hidden md:block relative">
          <button id="categories-btn" className="hover:text-yellow-300 no-underline focus:outline-none">
            Categories
          </button>
          <div id="categories-menu" className="absolute left-0 mt-2 w-48 rounded-lg border border-gray-200 shadow-lg opacity-0 transition-opacity duration-200 z-10 hidden">
            <a href="./Daily-Life.html" className="flex justify-between items-center px-4 py-2 hover:bg-blue-100 text-blue-800 font-semibold">
              Daily Life <span className="w-3.5 h-3.5 bg-blue-500 inline-block rounded-sm"></span>
            </a>
            <a href="./Business.html" className="flex justify-between items-center px-4 py-2 hover:bg-amber-100 text-amber-800 font-semibold">
              Business <span className="w-3.5 h-3.5 bg-amber-400 inline-block rounded-sm"></span>
            </a>
            <a href="./lovely.html" className="flex justify-between items-center px-4 py-2 hover:bg-rose-100 text-rose-800 font-semibold">
              Lovely <span className="w-3.5 h-3.5 bg-rose-500 inline-block rounded-sm"></span>
            </a>
            <a href="./Travel.html" className="flex justify-between items-center px-4 py-2 hover:bg-lime-100 text-lime-800 font-semibold">
              Travel <span className="w-3.5 h-3.5 bg-lime-500 inline-block rounded-sm"></span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
