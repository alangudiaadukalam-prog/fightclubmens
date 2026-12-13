import { createContext, useContext, useEffect, useState } from 'react';

const CART_STORAGE_KEY = 'fightclub_cart_v1';
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addToCart = (product, size = 'M', quantity = 1, openDrawer = true) => {
    if (!product) return;
    const qty = Math.max(1, Number(quantity) || 1);
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => entry.id === product.id && entry.size === size
      );
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + qty,
        };
        return next;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.image,
          category: product.category,
          size,
          quantity: qty,
        },
      ];
    });
    if (openDrawer) {
      setIsDrawerOpen(true);
    }
  };

  const updateQuantity = (productId, size, nextQty) => {
    if (nextQty <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === productId && entry.size === size
          ? { ...entry, quantity: nextQty }
          : entry
      )
    );
  };

  const removeFromCart = (productId, size) => {
    setItems((prev) =>
      prev.filter((entry) => !(entry.id === productId && entry.size === size))
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = items.reduce((sum, entry) => sum + entry.price * entry.quantity, 0);
  const originalTotal = items.reduce(
    (sum, entry) => sum + (entry.originalPrice || entry.price) * entry.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        cartCount,
        subtotal,
        originalTotal,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
