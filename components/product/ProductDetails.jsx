
"use client";

import { useState } from "react";
import ProductGallery from "./ProductGallery";
import QuantitySelector from "./QuantitySelector";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

import {
    HeartFilled,
    HeartOutlined,
} from "@ant-design/icons";

import toast from "react-hot-toast";

export default function ProductDetails({ product }) {
    const stock = Math.max(0, Number(product.stock) || 0);

    const [quantity, setQuantity] = useState(1);
    const [addedToCart, setAddedToCart] = useState(false);

    const { addToCart } = useCart();

    const {
        toggleWishlist,
        isInWishlist,
    } = useWishlist();

    const wishlistActive = isInWishlist(product.slug);
    const isOutOfStock = stock === 0;

    const decreaseQuantity = () => {
        setQuantity((current) => Math.max(1, current - 1));
    };

    const increaseQuantity = () => {
        setQuantity((current) =>
            Math.min(stock, current + 1)
        );
    };

    const handleWishlist = () => {
        toggleWishlist(product);

        toast.success(
            wishlistActive
                ? "Removed from wishlist"
                : "Added to wishlist",
            { duration: 1800 }
        );
    };

    const handleAddToCart = () => {
        if (isOutOfStock) {
            toast.error("This product is out of stock.");
            return;
        }

        if (quantity > stock) {
            toast.error(`Only ${stock} items are available.`);
            setQuantity(stock);
            return;
        }

        const result = addToCart(product, quantity);

        // If the cart context explicitly reports failure,
        // do not display a success notification.
        if (result === false) {
            return;
        }

        setAddedToCart(true);

        toast.success("Added to cart", {
            duration: 1800,
        });
    };

    return (
        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-20">
            {/* Breadcrumb */}
            <div className="mb-8 text-sm text-neutral-400">
                Home / Shop / {product.categoryInfo?.name || product.category}
            </div>

            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                {/* Gallery */}
                <ProductGallery product={product} />

                {/* Product Info */}
                <div className="flex flex-col justify-center">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-600">
                        {product.categoryInfo?.name || product.category}
                    </p>

                    <h1 className="mt-3 text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl">
                        {product.name}
                    </h1>

                    {/* Price */}
                    <div className="mt-6 flex items-center gap-3">
                        <span className="text-3xl font-black text-neutral-950">
                            ${product.price}
                        </span>

                        {product.oldPrice > 0 && (
                            <span className="text-lg text-neutral-400 line-through">
                                ${product.oldPrice}
                            </span>
                        )}
                    </div>

                    {/* Description */}
                    <p className="mt-6 max-w-xl text-base leading-7 text-neutral-500">
                        {product.description ||
                            "Premium sports equipment designed for performance, durability and everyday competitive use."}
                    </p>

                    {/* Stock Status */}
                    <div
                        className={`mt-6 flex items-center gap-2 text-sm font-semibold ${
                            isOutOfStock
                                ? "text-red-600"
                                : stock <= 5
                                  ? "text-amber-600"
                                  : "text-green-600"
                        }`}
                    >
                        <span
                            className={`h-2 w-2 rounded-full ${
                                isOutOfStock
                                    ? "bg-red-500"
                                    : stock <= 5
                                      ? "bg-amber-500"
                                      : "bg-green-500"
                            }`}
                        />

                        {isOutOfStock
                            ? "Out of Stock"
                            : stock <= 5
                              ? `Only ${stock} left in stock`
                              : "In Stock"}
                    </div>

                    {/* Quantity */}
                    <QuantitySelector
                        quantity={quantity}
                        onDecrease={decreaseQuantity}
                        onIncrease={increaseQuantity}
                        stock={stock}
                    />

                    {/* Actions */}
                    <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
                        {/* Add to Cart */}
                        <button
                            type="button"
                            onClick={handleAddToCart}
                            disabled={isOutOfStock}
                            className="h-14 w-full rounded-2xl bg-neutral-950 px-6 text-sm font-bold text-white shadow-lg shadow-neutral-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-500 hover:text-neutral-950 hover:shadow-xl hover:shadow-green-500/20 disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-500 disabled:shadow-none disabled:hover:translate-y-0 disabled:hover:bg-neutral-300 sm:flex-1"
                        >
                            {isOutOfStock
                                ? "Out of Stock"
                                : addedToCart
                                  ? "Added to Cart ✓"
                                  : "Add to Cart"}
                        </button>

                        {/* Wishlist */}
                        <button
                            type="button"
                            onClick={handleWishlist}
                            aria-label={
                                wishlistActive
                                    ? "Remove from wishlist"
                                    : "Add to wishlist"
                            }
                            className={`flex h-14 w-full items-center justify-center gap-2 rounded-2xl border px-6 text-sm font-bold transition-all duration-300 sm:w-14 sm:px-0 ${
                                wishlistActive
                                    ? "border-green-500 bg-green-500 text-neutral-950 shadow-lg shadow-green-500/20 hover:bg-green-400"
                                    : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
                            }`}
                        >
                            {wishlistActive ? (
                                <HeartFilled />
                            ) : (
                                <HeartOutlined />
                            )}

                            <span className="sm:hidden">
                                {wishlistActive ? "Saved" : "Wishlist"}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
