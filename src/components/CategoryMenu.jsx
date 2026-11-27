import { useState } from 'react';

export function CategoryMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="absolute left-0 mt-2 w-48 rounded-lg border border-gray-200 shadow-lg opacity-0 transition-opacity duration-200 z-10 hidden">
      <button onClick={() => setOpen(!open)} className="flex items-center gap-1 px-3 py-2 text-sm font-medium hover:bg-blue-100 rounded-lg focus:outline-none">
        Categories
        <span className={open ? 'text-white' : ''}>▾</span>
      </button>
      {open && (
        <ul className="mt-4 space-y-1 pl-5">
          <li><a href="./Daily-Life.html" className="block px-3 py-2 text-sm hover:bg-blue-50 rounded-md">Daily Life</a></li>
          <li><a href="./Business.html" className="block px-3 py-2 text-sm hover:bg-amber-50 rounded-md">Business</a></li>
          <li><a href="./lovely.html" className="block px-3 py-2 text-sm hover:bg-rose-50 rounded-md">Lovely</a></li>
          <li><a href="./Travel.html" className="block px-3 py-2 text-sm hover:bg-lime-50 rounded-md">Travel</a></li>
        </ul>
      )}
    </div>
  );
}
