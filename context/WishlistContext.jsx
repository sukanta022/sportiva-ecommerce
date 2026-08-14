"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState([]);

  const isInWishlist = (slug) => {
    return wishlistItems.some(
      (item) => item.slug === slug
    );
  };

  const toggleWishlist = (product) => {
    setWishlistItems((currentItems) => {
      const exists = currentItems.some(
        (item) => item.slug === product.slug
      );

      if (exists) {
        return currentItems.filter(
          (item) => item.slug !== product.slug
        );
      }

      return [...currentItems, product];
    });
  };

  const removeFromWishlist = (slug) => {
    setWishlistItems((currentItems) =>
      currentItems.filter(
        (item) => item.slug !== slug
      )
    );
  };

  const wishlistCount = useMemo(() => {
    return wishlistItems.length;
  }, [wishlistItems]);

  const value = {
    wishlistItems,
    wishlistCount,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider"
    );
  }

  return context;
}