"use client";

import { useState } from "react";
import ProductGallery from "./ProductGallery";
import QuantitySelector from "./QuantitySelector";
import { useCart } from "@/context/CartContext";
export default function ProductDetails({ product }) {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();
    const [addedToCart, setAddedToCart] = useState(false);
    const decreaseQuantity = () => {
        setQuantity((current) => Math.max(1, current - 1));
    };

    const increaseQuantity = () => {
        setQuantity((current) => current + 1);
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

                    <p className="mt-6 max-w-xl text-base leading-7 text-neutral-500">
                        Premium sports equipment designed for performance,
                        durability and everyday competitive use.
                    </p>

                    {/* Stock */}
                    <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-600">
                        <span className="h-2 w-2 rounded-full bg-green-500" />
                        In Stock
                    </div>

                    <QuantitySelector
                        quantity={quantity}
                        onDecrease={decreaseQuantity}
                        onIncrease={increaseQuantity}
                    />

                    {/* Add to Cart placeholder */}
                    <button
                        type="button"
                        onClick={() => {
                            addToCart(product, quantity);
                            setAddedToCart(true);
                        }}
                        className="mt-8 h-14 w-full rounded-2xl bg-neutral-950 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-green-500 hover:text-neutral-950 sm:w-80"
                    >
                        {addedToCart ? "Added to Cart ✓" : "Add to Cart"}
                    </button>

                </div>

            </div>

        </section>
    );
}