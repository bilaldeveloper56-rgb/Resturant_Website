import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  totalCount: 0,
  toast: null,
  hideToast: () => {}
});

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('nisar_cart_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('nisar_cart_items', JSON.stringify(items));
    } catch (e) {
      console.warn('Could not save cart:', e);
    }
  }, [items]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const hideToast = () => setToast(null);

  const addItem = (item, quantity = 1) => {
    setItems(prevItems => {
      const existingIndex = prevItems.findIndex(i => i.id === item.id || i._id === item.id);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        showToast(`Updated "${item.name}" quantity (${updated[existingIndex].quantity}) in your order enquiry.`);
        return updated;
      } else {
        const newItem = {
          id: item.id || item._id,
          name: item.name,
          category: item.category,
          price: item.price || 'Price to be confirmed',
          image: item.image,
          portion: item.portion,
          quantity: quantity
        };
        showToast(`Added "${item.name}" to your order enquiry!`);
        return [...prevItems, newItem];
      }
    });
  };

  const removeItem = (itemId) => {
    setItems(prev => {
      const itemToRemove = prev.find(i => i.id === itemId || i._id === itemId);
      if (itemToRemove) {
        showToast(`Removed "${itemToRemove.name}" from enquiry.`, 'info');
      }
      return prev.filter(i => i.id !== itemId && i._id !== itemId);
    });
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.id === itemId || item._id === itemId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('nisar_cart_items');
  };

  const totalCount = items.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalCount,
        toast,
        showToast,
        hideToast
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
