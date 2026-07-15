import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'marketa_cart';

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find((i) => i.id === action.item.id);
      if (existing) return state.map((i) => (i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i));
      return [...state, { ...action.item, qty: 1 }];
    }
    case 'REMOVE':
      return state.filter((i) => i.id !== action.id);
    case 'INCREASE':
      return state.map((i) => (i.id === action.id ? { ...i, qty: i.qty + 1 } : i));
    case 'DECREASE':
      return state.map((i) => (i.id === action.id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  // Lazy initializer hydrates from LocalStorage on first render only.
  const [items, dispatch] = useReducer(reducer, undefined, loadInitialCart);

  // Persist on every change — the PDF's "LocalStorage (Optional)" feature,
  // used for exactly what it's meant for: surviving a page refresh.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.warn('Could not save cart to LocalStorage:', err);
    }
  }, [items]);

  const totals = useMemo(() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = items.length ? 399 : 0; // flat ₹399 white-glove delivery
    const total = subtotal + shipping;
    const itemCount = items.reduce((s, i) => s + i.qty, 0);
    return { subtotal, shipping, total, itemCount };
  }, [items]);

  const value = {
    items,
    ...totals,
    addItem: (item) => dispatch({ type: 'ADD', item }),
    removeItem: (id) => dispatch({ type: 'REMOVE', id }),
    increase: (id) => dispatch({ type: 'INCREASE', id }),
    decrease: (id) => dispatch({ type: 'DECREASE', id }),
    clearCart: () => dispatch({ type: 'CLEAR' }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
