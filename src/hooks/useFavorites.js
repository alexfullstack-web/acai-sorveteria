import { useCallback, useEffect, useState } from 'react';

const KEY = 'acai-sorveteria:favorites:v1';
const listeners = new Set();

function read() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

/** Favoritos sincronizados entre componentes e salvos no navegador. */
export function useFavorites() {
  const [favs, setFavs] = useState(read);

  useEffect(() => {
    const fn = (v) => setFavs(v);
    listeners.add(fn);
    return () => listeners.delete(fn);
  }, []);

  const toggle = useCallback((id) => {
    const cur = read();
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    listeners.forEach((l) => l(next));
  }, []);

  return { favorites: favs, isFavorite: (id) => favs.includes(id), toggle };
}
