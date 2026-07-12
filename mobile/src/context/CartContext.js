import React, { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const addItem = (product, restaurantId, restaurantName) => {
    const currentRestaurant = items[0];
    const sameRestaurant = !currentRestaurant || (
      currentRestaurant.restaurantId != null
        ? String(currentRestaurant.restaurantId) === String(restaurantId)
        : currentRestaurant.restaurantName === restaurantName
    );
    if (!sameRestaurant) return false;
    setItems((current) => {
    const existing = current.find((item) => item.id === product.id);
    return existing
      ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { ...product, restaurantId, restaurantName, quantity: 1 }];
    });
    return true;
  };
  const replaceCart = (product, restaurantId, restaurantName) => setItems([{ ...product, restaurantId, restaurantName, quantity: 1 }]);
  const changeQuantity = (id, amount) => setItems((current) => current.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));
  const removeItem = (id) => setItems((current) => current.filter((item) => item.id !== id));
  const clearCart = () => setItems([]);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(() => ({ items, addItem, replaceCart, changeQuantity, removeItem, clearCart, itemCount, subtotal }), [items, itemCount, subtotal]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
