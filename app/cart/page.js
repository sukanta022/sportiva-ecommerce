"use client";

import Link from "next/link";
import { useState } from "react";
import {
  DeleteOutlined,
  MinusOutlined,
  PlusOutlined,
  ShoppingCartOutlined,
  TagOutlined,
  ArrowRightOutlined,
  FileTextOutlined,
} from "@ant-design/icons";

import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cartItems,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    clearCart, // Context-এ থাকলে ব্যবহার হবে, না থাকলে নিচের হ্যান্ডলার কাজ করবে
  } = useCart();

  // Local Interactive States
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderNote, setOrderNote] = useState("");
  const [showNoteInput, setShowNoteInput] = useState(false);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoCode.trim()) return;
    setPromoApplied(true);
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-green-500 selection:text-neutral-950">
      
      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-green-500/10 blur-[140px]" />
        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[140px]" />
      </div>

      {/* Header Section */}
      <section className="relative border-b border-white/10 bg-neutral-900/50 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-green-400">
                Your Selection
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Shopping Cart
              </h1>
            </div>

            {cartItems.length > 0 && (
              <button
                onClick={() => {
                  if (clearCart) clearCart();
                  else cartItems.forEach((item) => removeFromCart(item.slug));
                }}
                className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-400 transition-all hover:bg-red-500/20 active:scale-95"
              >
                <DeleteOutlined />
                <span>Clear Cart</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="relative mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14">
        {cartItems.length === 0 ? (
          /* Empty State */
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/60 px-6 py-20 text-center backdrop-blur-xl">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-neutral-800/80 text-3xl text-neutral-400 shadow-inner">
              <ShoppingCartOutlined />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-white">
              Your cart is empty
            </h2>

            <p className="mx-auto mt-2 max-w-md text-xs text-neutral-400 sm:text-sm">
              Looks like you haven't added any sports gear to your cart yet. Explore our catalog and grab your essentials!
            </p>

            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-green-500 px-6 py-3.5 text-sm font-bold text-neutral-950 shadow-lg shadow-green-500/20 transition-all hover:bg-green-400 hover:shadow-green-500/30 active:scale-95"
            >
              <span>Explore Products</span>
              <ArrowRightOutlined />
            </Link>
          </div>
        ) : (
          /* Cart Grid */
          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">

            {/* Cart Items List */}
            <div className="space-y-4">
              
              {/* Free Shipping Progress Indicator */}
              <div className="rounded-2xl border border-white/10 bg-neutral-900/60 p-4 backdrop-blur-xl">
                <div className="flex justify-between text-xs font-semibold text-neutral-300">
                  <span>🎉 Free Shipping unlocked!</span>
                  <span className="text-green-400">100% Covered</span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-neutral-800">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-green-500 to-emerald-400" />
                </div>
              </div>

              {cartItems.map((item) => (
                <article
                  key={item.slug}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/60 p-4 transition-all hover:border-white/20 sm:p-5 backdrop-blur-xl"
                >
                  <div className="flex gap-4 sm:gap-6">

                    {/* Product Image or Placeholder */}
                    <Link
                      href={`/products/${item.slug}`}
                      className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-neutral-950 border border-white/5 transition-transform duration-300 group-hover:scale-105 sm:h-28 sm:w-28"
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-xl font-black italic text-green-400">
                          {item.shortName || item.name?.substring(0, 2).toUpperCase()}
                        </span>
                      )}
                    </Link>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-green-400">
                              {item.category || "Equipment"}
                            </span>
                            <Link
                              href={`/products/${item.slug}`}
                              className="mt-0.5 block text-sm font-bold text-white transition-colors hover:text-green-400 sm:text-base line-clamp-1"
                            >
                              {item.name}
                            </Link>
                          </div>

                          {/* Delete Item Button */}
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.slug)}
                            aria-label={`Remove ${item.name}`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-red-500/10 hover:text-red-400"
                          >
                            <DeleteOutlined className="text-base" />
                          </button>
                        </div>
                      </div>

                      {/* Quantity Control & Pricing */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        
                        {/* Quantity Counter */}
                        <div className="flex h-9 items-center overflow-hidden rounded-xl border border-white/10 bg-neutral-950/80">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.slug, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                            className="flex h-full w-9 items-center justify-center text-neutral-400 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-30"
                          >
                            <MinusOutlined className="text-xs" />
                          </button>

                          <span className="flex h-full min-w-[36px] items-center justify-center px-2 text-xs font-bold text-white">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.slug, item.quantity + 1)
                            }
                            className="flex h-full w-9 items-center justify-center text-neutral-400 transition-colors hover:bg-white/5 hover:text-white"
                          >
                            <PlusOutlined className="text-xs" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-base font-black text-white sm:text-lg">
                            ${(Number(item.price) * item.quantity).toFixed(2)}
                          </p>
                          {item.quantity > 1 && (
                            <p className="text-[10px] text-neutral-400">
                              ${Number(item.price).toFixed(2)} each
                            </p>
                          )}
                        </div>

                      </div>
                    </div>
                  </div>
                </article>
              ))}

              {/* Add Order Note Toggle */}
              <div className="pt-2">
                <button
                  onClick={() => setShowNoteInput(!showNoteInput)}
                  className="flex items-center gap-2 text-xs font-semibold text-neutral-400 hover:text-green-400 transition-colors"
                >
                  <FileTextOutlined />
                  <span>{showNoteInput ? "Hide order note" : "Add order note or instructions"}</span>
                </button>

                {showNoteInput && (
                  <textarea
                    rows="3"
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Special instructions for seller or delivery..."
                    className="mt-3 w-full rounded-xl border border-white/10 bg-neutral-900/80 p-3 text-xs text-white placeholder-neutral-500 outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/20"
                  />
                )}
              </div>

            </div>

            {/* Sidebar Summary */}
            <aside className="h-fit rounded-3xl border border-white/10 bg-neutral-900/60 p-6 backdrop-blur-xl lg:sticky lg:top-24">
              <h2 className="text-lg font-bold text-white">Order Summary</h2>

              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="mt-5">
                <label className="mb-1.5 block text-xs font-semibold text-neutral-400">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Enter code"
                      disabled={promoApplied}
                      className="h-10 w-full rounded-xl border border-white/10 bg-neutral-950/80 pl-9 pr-3 text-xs text-white placeholder-neutral-500 outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/20 disabled:opacity-50"
                    />
                    <TagOutlined className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-neutral-500" />
                  </div>
                  <button
                    type="submit"
                    disabled={promoApplied || !promoCode.trim()}
                    className="h-10 rounded-xl bg-white/10 px-4 text-xs font-bold text-white transition-all hover:bg-white/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {promoApplied ? "Applied" : "Apply"}
                  </button>
                </div>
                {promoApplied && (
                  <p className="mt-1.5 text-[11px] font-semibold text-green-400">
                    ✓ Promo code applied successfully!
                  </p>
                )}
              </form>

              {/* Calculation Details */}
              <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-xs">
                <div className="flex justify-between text-neutral-400">
                  <span>Subtotal</span>
                  <span className="font-semibold text-white">
                    ${cartSubtotal.toFixed(2)}
                  </span>
                </div>

                {promoApplied && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount</span>
                    <span className="font-semibold">-$10.00</span>
                  </div>
                )}

                <div className="flex justify-between text-neutral-400">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-green-400">Free</span>
                </div>

                <div className="flex justify-between text-neutral-400">
                  <span>Estimated Tax</span>
                  <span className="font-semibold text-white">$0.00</span>
                </div>
              </div>

              {/* Total Price */}
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-sm font-bold text-white">Total</span>
                <span className="text-2xl font-black text-white">
                  ${(promoApplied ? Math.max(0, cartSubtotal - 10) : cartSubtotal).toFixed(2)}
                </span>
              </div>

              {/* Action Buttons */}
              <Link
                href="/checkout"
                className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-500 text-sm font-bold text-neutral-950 shadow-lg shadow-green-500/20 transition-all hover:bg-green-400 hover:shadow-green-500/30 active:scale-[0.99]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRightOutlined />
              </Link>

              <Link
                href="/products"
                className="mt-3 flex h-11 w-full items-center justify-center rounded-xl border border-white/10 bg-neutral-950 text-xs font-semibold text-neutral-300 transition-all hover:bg-neutral-900 hover:text-white"
              >
                Continue Shopping
              </Link>

              {/* Security Badge */}
              <p className="mt-4 text-center text-[10px] text-neutral-500">
                🔒 Secure 256-Bit SSL Encrypted Checkout
              </p>

            </aside>

          </div>
        )}
      </section>

    </main>
  );
}