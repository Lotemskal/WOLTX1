import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // Load initial cart from localStorage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("wolt-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      console.error("Error reading wolt-cart from localStorage:", e);
      return [];
    }
  });

  const [cartRestaurant, setCartRestaurant] = useState(() => {
    try {
      const savedResto = localStorage.getItem("wolt-cart-restaurant");
      return savedResto ? JSON.parse(savedResto) : null;
    } catch (e) {
      console.error("Error reading wolt-cart-restaurant from localStorage:", e);
      return null;
    }
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("wolt-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (cartRestaurant) {
      localStorage.setItem("wolt-cart-restaurant", JSON.stringify(cartRestaurant));
    } else {
      localStorage.removeItem("wolt-cart-restaurant");
    }
  }, [cartRestaurant]);

  // Actions
  const clearCart = () => {
    setCart([]);
    setCartRestaurant(null);
  };

  const addToCart = (product, restaurant) => {
    // If cart has items from a different restaurant
    if (cartRestaurant && cartRestaurant.id !== restaurant.id) {
      const confirmClear = window.confirm(
        `You already have items from "${cartRestaurant.name}" in your cart. Would you like to clear your cart and start a new order from "${restaurant.name}"?`
      );
      if (!confirmClear) {
        return false; // Action cancelled
      }
      // Clear cart before adding
      setCart([{ ...product, quantity: 1, restaurantId: restaurant.id }]);
      setCartRestaurant({ id: restaurant.id, name: restaurant.name });
      return true;
    }

    // Set restaurant if first item
    if (!cartRestaurant) {
      setCartRestaurant({ id: restaurant.id, name: restaurant.name });
    }

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1, restaurantId: restaurant.id }];
      }
    });
    return true;
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => {
      const updated = prevCart.filter((item) => item.id !== productId);
      if (updated.length === 0) {
        setCartRestaurant(null);
      }
      return updated;
    });
  };

  const updateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((prevCart) => {
      const updated = prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQty } : item
      );
      return updated;
    });
  };

  // Derived state
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.priceCents * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartRestaurant,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
