"use client";

import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        if (typeof window === "undefined") {
            return [];
        }

        try {
            const storedCart =
                localStorage.getItem("sports-cart");

            return storedCart
                ? JSON.parse(storedCart)
                : [];
        } catch (error) {
            console.error("Failed to load cart:", error);
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem(
            "sports-cart",
            JSON.stringify(cartItems)
        );
    }, [cartItems]);

    // Add product to cart
    const addToCart = (product, quantity = 1) => {
        setCartItems((currentItems) => {
            const existingItem = currentItems.find(
                (item) => item.slug === product.slug
            );

            if (existingItem) {
                return currentItems.map((item) =>
                    item.slug === product.slug
                        ? {
                            ...item,
                            quantity: item.quantity + quantity,
                        }
                        : item
                );
            }

            return [
                ...currentItems,
                {
                    ...product,
                    quantity,
                },
            ];
        });
    };

    // Remove product
    const removeFromCart = (slug) => {
        setCartItems((currentItems) =>
            currentItems.filter(
                (item) => item.slug !== slug
            )
        );
    };

    // Update quantity
    const updateQuantity = (slug, quantity) => {
        if (quantity < 1) return;

        setCartItems((currentItems) =>
            currentItems.map((item) =>
                item.slug === slug
                    ? {
                        ...item,
                        quantity,
                    }
                    : item
            )
        );
    };

    // Clear cart
    const clearCart = () => {
        setCartItems([]);
    };

    // Total item count
    const cartCount = useMemo(() => {
        return cartItems.reduce(
            (total, item) => total + item.quantity,
            0
        );
    }, [cartItems]);

    // Cart subtotal
    const cartSubtotal = useMemo(() => {
        return cartItems.reduce(
            (total, item) =>
                total + Number(item.price) * item.quantity,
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