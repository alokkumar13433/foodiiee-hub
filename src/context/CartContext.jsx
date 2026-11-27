import { createContext, useContext, useEffect, useReducer, useState } from 'react';

const CartContext = createContext(null);

const CART_KEY = 'fh_cart';

function loadCart() {
  try {
    const saved = localStorage.getItem(CART_KEY);
    return saved ? JSON.parse(saved) : { items: [], restaurantId: null, restaurantName: null };
  } catch {
    return { items: [], restaurantId: null, restaurantName: null };
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { item } = action;
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return {
        ...state,
        restaurantId: item.restaurantId,
        restaurantName: item.restaurantName,
        items: [...state.items, { ...item, quantity: 1 }],
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.id),
        restaurantId: state.items.length === 1 ? null : state.restaurantId,
        restaurantName: state.items.length === 1 ? null : state.restaurantName,
      };
    case 'INCREMENT':
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.id ? { ...i, quantity: i.quantity + 1 } : i
        ),
      };
    case 'DECREMENT':
      return {
        ...state,
        items: state.items
          .map((i) => (i.id === action.id ? { ...i, quantity: i.quantity - 1 } : i))
          .filter((i) => i.quantity > 0),
        restaurantId:
          state.items.filter((i) => i.quantity > 0 && i.id !== action.id).length === 0 &&
          state.items.find((i) => i.id === action.id)?.quantity === 1
            ? null
            : state.restaurantId,
      };
    case 'CLEAR':
      return { items: [], restaurantId: null, restaurantName: null };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, null, loadCart);
  const [isOpen, setIsOpen] = useState(false);
  const [pendingItem, setPendingItem] = useState(null);
  const [showConflictModal, setShowConflictModal] = useState(false);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  const itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const deliveryFee = cart.items.length > 0 ? (cart.restaurantId === 'spice-route' ? 49 : 39) : 0;
  const discount = subtotal >= 599 ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + deliveryFee - discount;

  function addItem(item) {
    if (cart.restaurantId && cart.restaurantId !== item.restaurantId && cart.items.length > 0) {
      setPendingItem(item);
      setShowConflictModal(true);
      return;
    }
    dispatch({ type: 'ADD_ITEM', item });
  }

  function confirmNewCart() {
    if (pendingItem) {
      dispatch({ type: 'CLEAR' });
      dispatch({ type: 'ADD_ITEM', item: pendingItem });
      setPendingItem(null);
    }
    setShowConflictModal(false);
  }

  function cancelConflict() {
    setPendingItem(null);
    setShowConflictModal(false);
  }

  function removeItem(id) {
    dispatch({ type: 'REMOVE_ITEM', id });
  }

  function increment(id) {
    dispatch({ type: 'INCREMENT', id });
  }

  function decrement(id) {
    dispatch({ type: 'DECREMENT', id });
  }

  function clearCart() {
    dispatch({ type: 'CLEAR' });
  }

  function getItemQuantity(id) {
    return cart.items.find((i) => i.id === id)?.quantity || 0;
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        setIsOpen,
        itemCount,
        subtotal,
        deliveryFee,
        discount,
        total,
        addItem,
        removeItem,
        increment,
        decrement,
        clearCart,
        getItemQuantity,
        showConflictModal,
        confirmNewCart,
        cancelConflict,
        pendingItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
