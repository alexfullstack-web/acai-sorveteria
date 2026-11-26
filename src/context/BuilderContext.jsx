import { createContext, useContext, useMemo, useState } from 'react';

/**
 * Permite que qualquer parte do site (cardápio, carrinho) abra o
 * configurador com uma seleção pronta — para personalizar um item
 * do cardápio ou editar um açaí que já está no carrinho.
 */
const BuilderContext = createContext(null);

export function BuilderProvider({ children }) {
  const [request, setRequest] = useState(null); // { selection, editKey?, name?, nonce }

  const value = useMemo(
    () => ({
      request,
      startBuilder: (selection = null, opts = {}) => {
        setRequest({ selection, ...opts, nonce: Date.now() });
        requestAnimationFrame(() =>
          document.getElementById('monte')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
        );
      },
      consume: () => setRequest(null),
    }),
    [request],
  );

  return <BuilderContext.Provider value={value}>{children}</BuilderContext.Provider>;
}

export const useBuilder = () => useContext(BuilderContext);
