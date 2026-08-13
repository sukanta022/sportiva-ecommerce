"use client";

import Link from "next/link";
import {
    DeleteOutlined,
    MinusOutlined,
    PlusOutlined,
} from "@ant-design/icons";

import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const {
        cartItems,
        cartSubtotal,
        updateQuantity,
        removeFromCart,
    } = useCart();

    return (
        <main className="min-h-screen bg-neutral-50">

            {/* Header */}
            <section className="border-b border-neutral-200 bg-white">
                <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-600">
                        Your Selection
                    </p>

                    <h1 className="mt-3 text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl">
                        Shopping Cart
                    </h1>

                    <p className="mt-4 text-neutral-500">
                        Review your selected sports equipment before checkout.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">

                {cartItems.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-neutral-300 bg-white px-6 py-20 text-center">

                        <h2 className="text-2xl font-black text-neutral-950">
                            Your cart is empty
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-neutral-500">
                            You have not added any sports equipment to your cart yet.
                        </p>

                        <Link
                            href="/products"
                            className="mt-6 inline-flex rounded-full bg-neutral-950 px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-green-500 hover:text-neutral-950"
                        >
                            Continue Shopping
                        </Link>

                    </div>
                ) : (
                    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">

                        {/* Cart Items */}
                        <div className="space-y-4">

                            {cartItems.map((item) => (
                                <article
                                    key={item.slug}
                                    className="rounded-3xl border border-neutral-200 bg-white p-5 sm:p-6"
                                >
                                    <div className="flex gap-5">

                                        {/* Product Visual */}
                                        <Link
                                            href={`/products/${item.slug}`}
                                            className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-neutral-100"
                                        >
                                            <span className="text-2xl font-black italic text-green-600">
                                                {item.shortName}
                                            </span>
                                        </Link>

                                        {/* Product Info */}
                                        <div className="min-w-0 flex-1">

                                            <div className="flex items-start justify-between gap-4">

                                                <div>
                                                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                                                        {item.category}
                                                    </p>

                                                    <Link
                                                        href={`/products/${item.slug}`}
                                                        className="mt-1 block text-base font-black text-neutral-950 hover:text-green-600"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => removeFromCart(item.slug)}
                                                    aria-label={`Remove ${item.name}`}
                                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-500"
                                                >
                                                    <DeleteOutlined />
                                                </button>

                                            </div>

                                            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

                                                {/* Quantity */}
                                                <div className="flex h-10 items-center overflow-hidden rounded-xl border border-neutral-200">

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.slug,
                                                                item.quantity - 1
                                                            )
                                                        }
                                                        disabled={item.quantity <= 1}
                                                        className="flex h-full w-10 items-center justify-center text-neutral-600 hover:bg-neutral-100 disabled:opacity-30"
                                                    >
                                                        <MinusOutlined />
                                                    </button>

                                                    <span className="flex h-full min-w-10 items-center justify-center border-x border-neutral-200 px-2 text-sm font-bold">
                                                        {item.quantity}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.slug,
                                                                item.quantity + 1
                                                            )
                                                        }
                                                        className="flex h-full w-10 items-center justify-center text-neutral-600 hover:bg-neutral-100"
                                                    >
                                                        <PlusOutlined />
                                                    </button>

                                                </div>

                                                {/* Price */}
                                                <p className="text-lg font-black text-neutral-950">
                                                    $
                                                    {(
                                                        Number(item.price) *
                                                        item.quantity
                                                    ).toFixed(2)}
                                                </p>

                                            </div>

                                        </div>
                                    </div>
                                </article>
                            ))}

                        </div>

                        {/* Summary */}
                        <aside className="h-fit rounded-3xl border border-neutral-200 bg-white p-6 lg:sticky lg:top-24">

                            <h2 className="text-xl font-black text-neutral-950">
                                Order Summary
                            </h2>

                            <div className="mt-6 space-y-4 border-b border-neutral-200 pb-6">

                                <div className="flex justify-between text-sm">
                                    <span className="text-neutral-500">
                                        Subtotal
                                    </span>

                                    <span className="font-bold text-neutral-950">
                                        ${cartSubtotal.toFixed(2)}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-neutral-500">
                                        Shipping
                                    </span>

                                    <span className="font-bold text-green-600">
                                        Free
                                    </span>
                                </div>

                            </div>

                            <div className="mt-6 flex items-center justify-between">
                                <span className="font-bold text-neutral-950">
                                    Total
                                </span>

                                <span className="text-2xl font-black text-neutral-950">
                                    ${cartSubtotal.toFixed(2)}
                                </span>
                            </div>

                            <Link
                                href="/checkout"
                                className="mt-6 flex h-14 items-center justify-center rounded-2xl bg-green-500 text-sm font-bold text-neutral-950 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-400 hover:shadow-lg"
                            >
                                Proceed to Checkout
                            </Link>

                            <Link
                                href="/products"
                                className="mt-3 flex h-12 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-sm font-bold text-neutral-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-neutral-300 hover:bg-neutral-50 hover:shadow-sm"
                            >
                                Continue Shopping
                            </Link>

                        </aside>

                    </div>
                )}

            </section>
        </main>
    );
}