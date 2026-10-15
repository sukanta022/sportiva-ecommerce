"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartLoaded, setIsCartLoaded] = useState(false);

  // Keep the latest cart available for consecutive updates.
  const cartItemsRef = useRef([]);

  const commitCartItems = (nextItems) => {
    cartItemsRef.current = nextItems;
    setCartItems(nextItems);
  };

  // Load cart from localStorage after client mounts.
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem("sports-cart");

      if (storedCart) {
        const parsedCart = JSON.parse(storedCart);

        if (Array.isArray(parsedCart)) {
          cartItemsRef.current = parsedCart;
          setCartItems(parsedCart);
        }
      }
    } catch (error) {
      console.error("Failed to load cart:", error);
    } finally {
      setIsCartLoaded(true);
    }
  }, []);

  // Save cart to localStorage.
  useEffect(() => {
    if (!isCartLoaded) {
      return;
    }

    localStorage.setItem(
      "sports-cart",
      JSON.stringify(cartItems)
    );
  }, [cartItems, isCartLoaded]);

  // Add product with stock validation.
  const addToCart = (product, quantity = 1) => {
    const stock = Math.max(0, Number(product.stock) || 0);
    const requestedQuantity = Number(quantity);

    if (
      !Number.isInteger(requestedQuantity) ||
      requestedQuantity < 1
    ) {
      return false;
    }

    if (stock <= 0) {
      return false;
    }

    const currentItems = cartItemsRef.current;

    const existingItem = currentItems.find(
      (item) => item.slug === product.slug
    );

    const currentQuantity = existingItem
      ? Number(existingItem.quantity) || 0
      : 0;

    if (currentQuantity + requestedQuantity > stock) {
      return false;
    }

    let nextItems;

    if (existingItem) {
      nextItems = currentItems.map((item) =>
        item.slug === product.slug
          ? {
              ...item,
              quantity: currentQuantity + requestedQuantity,
              stock,
            }
          : item
      );
    } else {
      nextItems = [
        ...currentItems,
        {
          ...product,
          stock,
          quantity: requestedQuantity,
        },
      ];
    }

    commitCartItems(nextItems);
    return true;
  };

  // Remove product.
  const removeFromCart = (slug) => {
    const nextItems = cartItemsRef.current.filter(
      (item) => item.slug !== slug
    );

    commitCartItems(nextItems);
  };

  // Update quantity without exceeding available stock.
  const updateQuantity = (slug, quantity) => {
    const requestedQuantity = Number(quantity);

    if (
      !Number.isInteger(requestedQuantity) ||
      requestedQuantity < 1
    ) {
      return false;
    }

    const currentItems = cartItemsRef.current;

    const existingItem = currentItems.find(
      (item) => item.slug === slug
    );

    if (!existingItem) {
      return false;
    }

    const stock = Math.max(
      0,
      Number(existingItem.stock) || 0
    );

    if (stock <= 0 || requestedQuantity > stock) {
      return false;
    }

    const nextItems = currentItems.map((item) =>
      item.slug === slug
        ? {
            ...item,
            quantity: requestedQuantity,
          }
        : item
    );

    commitCartItems(nextItems);
    return true;
  };

  // Clear cart.
  const clearCart = () => {
    commitCartItems([]);
  };

  // Total item count.
  const cartCount = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + (Number(item.quantity) || 0),
      0
    );
  }, [cartItems]);

  // Cart subtotal.
  const cartSubtotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) =>
        total +
        (Number(item.price) || 0) *
          (Number(item.quantity) || 0),
      0
    );
  }, [cartItems]);

  const value = {
    cartItems,
    cartCount,
    cartSubtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}
