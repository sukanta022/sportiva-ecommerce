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
    const [quantity, setQuantity] = useState(1);
    const [addedToCart, setAddedToCart] = useState(false);

    const { addToCart } = useCart();

    const {
        toggleWishlist,
        isInWishlist,
    } = useWishlist();

    const wishlistActive = isInWishlist(product.slug);

    const decreaseQuantity = () => {
        setQuantity((current) =>
            Math.max(1, current - 1)
        );
    };

    const increaseQuantity = () => {
        setQuantity((current) => current + 1);
    };

    const handleWishlist = () => {
        toggleWishlist(product);

        toast.success(
            wishlistActive
                ? "Removed from wishlist"
                : "Added to wishlist",
            {
                duration: 1800,
            }
        );
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setAddedToCart(true);

        toast.success("Added to cart", {
            duration: 1800,
        });
    };

    return (
        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-20">

            {/* Breadcrumb */}
            <div className="mb-8 text-sm text-neutral-400">
                Home / Shop / {product.category}
            </div>

            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">

                {/* Gallery */}
                <ProductGallery product={product} />

                {/* Product Info */}
                <div className="flex flex-col justify-center">

                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-600">
                        {product.category}
                    </p>

                    <h1 className="mt-3 text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl">
                        {product.name}
                    </h1>

                    {/* Price */}
                    <div className="mt-6 flex items-center gap-3">

                        <span className="text-3xl font-black text-neutral-950">
                            ${product.price}
                        </span>

                        {product.oldPrice && (
                            <span className="text-lg text-neutral-400 line-through">
                                ${product.oldPrice}
                            </span>
                        )}

                    </div>

                    {/* Description */}
                    <p className="mt-6 max-w-xl text-base leading-7 text-neutral-500">
                        Premium sports equipment designed for
                        performance, durability and everyday
                        competitive use.
                    </p>

                    {/* Stock */}
                    <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-600">

                        <span className="h-2 w-2 rounded-full bg-green-500" />

                        In Stock

                    </div>

                    {/* Quantity */}
                    <QuantitySelector
                        quantity={quantity}
                        onDecrease={decreaseQuantity}
                        onIncrease={increaseQuantity}
                    />

                    {/* Actions */}
                    <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">

                        {/* Add to Cart */}
                        <button
                            type="button"
                            onClick={handleAddToCart}
                            className="h-14 w-full cursor-pointer rounded-2xl bg-neutral-950 px-6 text-sm font-bold text-white shadow-lg shadow-neutral-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-500 hover:text-neutral-950 hover:shadow-xl hover:shadow-green-500/20 sm:flex-1"
                        >
                            {addedToCart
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
                            className={`flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border px-6 text-sm font-bold transition-all duration-300 sm:w-14 sm:px-0 ${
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
                                {wishlistActive
                                    ? "Saved"
                                    : "Wishlist"}
                            </span>
                        </button>

                    </div>

                </div>

            </div>

        </section>
    );
}