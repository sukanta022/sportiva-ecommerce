"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isWishlistLoaded, setIsWishlistLoaded] = useState(false);

  // Load wishlist from localStorage after client mounts
  useEffect(() => {
    try {
      const storedWishlist =
        localStorage.getItem("sports-wishlist");

      if (storedWishlist) {
        const parsedWishlist =
          JSON.parse(storedWishlist);

        if (Array.isArray(parsedWishlist)) {
          setWishlistItems(parsedWishlist);
        }
      }
    } catch (error) {
      console.error(
        "Failed to load wishlist:",
        error
      );
    } finally {
      setIsWishlistLoaded(true);
    }
  }, []);

  // Save wishlist to localStorage
  useEffect(() => {
    if (!isWishlistLoaded) {
      return;
    }

    localStorage.setItem(
      "sports-wishlist",
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems, isWishlistLoaded]);

  // Check wishlist
  const isInWishlist = (slug) => {
    return wishlistItems.some(
      (item) => item.slug === slug
    );
  };

  // Add / Remove wishlist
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

      return [
        ...currentItems,
        product,
      ];
    });
  };

  // Remove product
  const removeFromWishlist = (slug) => {
    setWishlistItems((currentItems) =>
      currentItems.filter(
        (item) => item.slug !== slug
      )
    );
  };

  // Wishlist count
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