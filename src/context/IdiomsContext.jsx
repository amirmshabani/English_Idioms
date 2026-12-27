// Loads approved user-submitted idioms once and shares them across pages.
import { createContext, useContext, useEffect, useState } from 'react';
import { fetchApprovedIdioms } from '../api/idioms';

const IdiomsContext = createContext([]);

export function IdiomsProvider({ children }) {
  const [idioms, setIdioms] = useState([]);

  useEffect(() => {
    let active = true;
    fetchApprovedIdioms().then((list) => {
      if (active) setIdioms(list);
    });
    return () => {
      active = false;
    };
  }, []);

  return <IdiomsContext.Provider value={idioms}>{children}</IdiomsContext.Provider>;
}

// Approved idioms; pass a categoryId to filter to one category.
export function useApprovedIdioms(categoryId) {
  const idioms = useContext(IdiomsContext);
  return categoryId ? idioms.filter((item) => item.categoryId === categoryId) : idioms;
}
