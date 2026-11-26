import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { uid } from '../utils/format.js';

const CartContext = createContext(null);
const STORAGE_KEY = 'acai-sorveteria:cart:v1';

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((i) => i && i.key && i.qty > 0) : [];
  } catch {
    return [];
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      // Itens idênticos (mesmo produto, variante e sem personalização) somam quantidade.
      const same = action.item.mergeKey && state.find((i) => i.mergeKey === action.item.mergeKey);
      if (same) return state.map((i) => (i === same ? { ...i, qty: Math.min(99, i.qty + action.item.qty) } : i));
      return [...state, { ...action.item, key: uid() }];
    }
    case 'update':
      return state.map((i) => (i.key === action.key ? { ...i, ...action.item, key: i.key } : i));
    case 'qty':
      return state
        .map((i) => (i.key === action.key ? { ...i, qty: Math.max(0, Math.min(99, action.qty)) } : i))
        .filter((i) => i.qty > 0);
    case 'remove':
      return state.filter((i) => i.key !== action.key);
    case 'clear':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, loadCart);
  const [isOpen, setOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [bump, setBump] = useState(0);
  const toastTimer = useRef();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* armazenamento indisponível: carrinho segue só em memória */
    }
  }, [items]);

  const notify = useCallback((t) => {
    clearTimeout(toastTimer.current);
    setToast({ id: uid(), ...t });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const addItem = useCallback(
    (item) => {
      dispatch({ type: 'add', item: { qty: 1, ...item } });
      setBump((b) => b + 1);
      notify({ title: 'Adicionado ao carrinho!', text: item.name, image: item.image, photo: item.photo });
    },
    [notify],
  );

  const value = useMemo(
    () => ({
      items,
      addItem,
      updateItem: (key, item, { silent = false } = {}) => {
        dispatch({ type: 'update', key, item });
        if (!silent) notify({ title: 'Item atualizado', text: item.name, image: item.image, photo: item.photo });
      },
      setQty: (key, qty) => dispatch({ type: 'qty', key, qty }),
      removeItem: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
      count: items.reduce((s, i) => s + i.qty, 0),
      isOpen,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      checkoutOpen,
      openCheckout: () => {
        setOpen(false);
        setCheckoutOpen(true);
      },
      closeCheckout: () => setCheckoutOpen(false),
      toast,
      dismissToast: () => setToast(null),
      notify,
      bump,
    }),
    [items, addItem, isOpen, checkoutOpen, toast, notify, bump],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart precisa estar dentro de <CartProvider>');
  return ctx;
};
