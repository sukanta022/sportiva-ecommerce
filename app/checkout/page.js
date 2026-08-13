"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeftOutlined,
  LockOutlined,
  CheckCircleFilled,
} from "@ant-design/icons";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const {
    cartItems,
    cartSubtotal,
  } = useCart();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "Bangladesh",
  });

  const [errors, setErrors] = useState({});

  const shipping = cartSubtotal >= 100 ? 0 : 10;

  const total = cartSubtotal + shipping;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required.";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required.";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required.";
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = "Postal code is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    if (!cartItems || cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: cartItems,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to start checkout."
        );
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Checkout Error:", error);

      alert(
        error.message ||
          "Something went wrong. Please try again."
      );

      setIsSubmitting(false);
    }
  };

  if (!cartItems || cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-neutral-50">
        <section className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center px-6 py-20">
          <div className="text-center">
            <h1 className="text-3xl font-black text-neutral-950">
              Your cart is empty
            </h1>

            <p className="mt-3 text-sm text-neutral-500">
              Add some sports equipment before proceeding
              to checkout.
            </p>

            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-green-500 px-6 py-3 text-sm font-bold text-neutral-950 transition-all hover:-translate-y-0.5 hover:bg-green-400 hover:shadow-lg"
            >
              Continue Shopping
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-50">

      {/* Header */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">

          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-500 transition-colors hover:text-neutral-950"
          >
            <ArrowLeftOutlined />
            Back to Cart
          </Link>

          <div className="mt-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-600">
              Secure Checkout
            </p>

            <h1 className="mt-3 text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl">
              Complete Your Order
            </h1>

            <div className="mt-4 flex items-center gap-2 text-sm text-neutral-500">
              <LockOutlined />
              <span>
                Your information is securely protected.
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Checkout */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-16">

        <div className="grid gap-8 lg:grid-cols-[1fr_400px]">

          {/* ================= FORM ================= */}

          <form
            id="checkout-form"
            onSubmit={handleSubmit}
            className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8"
          >

            {/* Contact */}
            <div>
              <h2 className="text-xl font-black text-neutral-950">
                Contact Information
              </h2>

              <p className="mt-1 text-sm text-neutral-500">
                We will use this information to contact you
                about your order.
              </p>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">

              {/* First Name */}
              <div>
                <label className="text-sm font-bold text-neutral-950">
                  First Name
                </label>

                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  className={`mt-2 h-12 w-full rounded-xl border ${
                    errors.firstName
                      ? "border-red-500"
                      : "border-neutral-200"
                  } bg-white px-4 text-sm outline-none transition-all focus:border-neutral-950 focus:ring-4 focus:ring-neutral-100`}
                />

                {errors.firstName && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.firstName}
                  </p>
                )}
              </div>

              {/* Last Name */}
              <div>
                <label className="text-sm font-bold text-neutral-950">
                  Last Name
                </label>

                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  className={`mt-2 h-12 w-full rounded-xl border ${
                    errors.lastName
                      ? "border-red-500"
                      : "border-neutral-200"
                  } bg-white px-4 text-sm outline-none transition-all focus:border-neutral-950 focus:ring-4 focus:ring-neutral-100`}
                />

                {errors.lastName && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.lastName}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-bold text-neutral-950">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={`mt-2 h-12 w-full rounded-xl border ${
                    errors.email
                      ? "border-red-500"
                      : "border-neutral-200"
                  } bg-white px-4 text-sm outline-none transition-all focus:border-neutral-950 focus:ring-4 focus:ring-neutral-100`}
                />

                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="text-sm font-bold text-neutral-950">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+880 1XXXXXXXXX"
                  className={`mt-2 h-12 w-full rounded-xl border ${
                    errors.phone
                      ? "border-red-500"
                      : "border-neutral-200"
                  } bg-white px-4 text-sm outline-none transition-all focus:border-neutral-950 focus:ring-4 focus:ring-neutral-100`}
                />

                {errors.phone && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.phone}
                  </p>
                )}
              </div>

            </div>

            {/* Shipping */}
            <div className="mt-10 border-t border-neutral-100 pt-10">

              <h2 className="text-xl font-black text-neutral-950">
                Shipping Address
              </h2>

              <p className="mt-1 text-sm text-neutral-500">
                Where should we deliver your order?
              </p>

              <div className="mt-6 space-y-5">

                {/* Address */}
                <div>
                  <label className="text-sm font-bold text-neutral-950">
                    Street Address
                  </label>

                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House, road, area"
                    className={`mt-2 h-12 w-full rounded-xl border ${
                      errors.address
                        ? "border-red-500"
                        : "border-neutral-200"
                    } bg-white px-4 text-sm outline-none transition-all focus:border-neutral-950 focus:ring-4 focus:ring-neutral-100`}
                  />

                  {errors.address && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                  {/* City */}
                  <div>
                    <label className="text-sm font-bold text-neutral-950">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Dhaka"
                      className={`mt-2 h-12 w-full rounded-xl border ${
                        errors.city
                          ? "border-red-500"
                          : "border-neutral-200"
                      } bg-white px-4 text-sm outline-none transition-all focus:border-neutral-950 focus:ring-4 focus:ring-neutral-100`}
                    />

                    {errors.city && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  {/* Postal Code */}
                  <div>
                    <label className="text-sm font-bold text-neutral-950">
                      Postal Code
                    </label>

                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleChange}
                      placeholder="1205"
                      className={`mt-2 h-12 w-full rounded-xl border ${
                        errors.postalCode
                          ? "border-red-500"
                          : "border-neutral-200"
                      } bg-white px-4 text-sm outline-none transition-all focus:border-neutral-950 focus:ring-4 focus:ring-neutral-100`}
                    />

                    {errors.postalCode && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.postalCode}
                      </p>
                    )}
                  </div>

                </div>

                {/* Country */}
                <div>
                  <label className="text-sm font-bold text-neutral-950">
                    Country
                  </label>

                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    disabled
                    className="mt-2 h-12 w-full rounded-xl border border-neutral-200 bg-neutral-100 px-4 text-sm text-neutral-500 outline-none"
                  />
                </div>

              </div>
            </div>

            {/* Mobile Payment Button */}
            <div className="mt-10 border-t border-neutral-100 pt-8 lg:hidden">

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-14 w-full items-center justify-center rounded-2xl bg-green-500 text-sm font-black text-neutral-950 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-400 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Redirecting to Payment..."
                  : "Continue to Payment"}
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-400">
                <LockOutlined />
                Secure payment powered by Stripe
              </div>

            </div>

          </form>

          {/* ================= ORDER SUMMARY ================= */}

          <aside className="h-fit rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8 lg:sticky lg:top-24">

            <div className="flex items-center justify-between">

              <h2 className="text-xl font-black text-neutral-950">
                Order Summary
              </h2>

              <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-bold text-neutral-600">
                {cartItems.length}{" "}
                {cartItems.length === 1
                  ? "item"
                  : "items"}
              </span>

            </div>

            {/* Products */}
            <div className="mt-6 space-y-5">

              {cartItems.map((item) => (
                <div
                  key={item.slug}
                  className="flex gap-4"
                >

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-green-200 to-green-500">
                    <span className="text-lg font-black italic text-neutral-950">
                      {item.shortName}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="line-clamp-2 text-sm font-bold text-neutral-950">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-neutral-400">
                      Qty: {item.quantity}
                    </p>

                  </div>

                  <span className="text-sm font-black text-neutral-950">
                    $
                    {(
                      Number(item.price) *
                      item.quantity
                    ).toFixed(2)}
                  </span>

                </div>
              ))}

            </div>

            {/* Price */}
            <div className="mt-8 space-y-4 border-t border-neutral-100 pt-6">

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

                <span className="font-bold text-neutral-950">
                  {shipping === 0
                    ? "FREE"
                    : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              {cartSubtotal < 100 && (
                <p className="text-xs leading-5 text-neutral-400">
                  Add $
                  {(100 - cartSubtotal).toFixed(2)}{" "}
                  more to get free shipping.
                </p>
              )}

            </div>

            {/* Total */}
            <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-6">

              <span className="text-base font-bold text-neutral-950">
                Total
              </span>

              <span className="text-2xl font-black text-neutral-950">
                ${total.toFixed(2)}
              </span>

            </div>

            {/* Desktop Payment Button */}
            <div className="mt-8 hidden lg:block">

              <button
                type="submit"
                form="checkout-form"
                disabled={isSubmitting}
                className="flex h-14 w-full items-center justify-center rounded-2xl bg-green-500 text-sm font-black text-neutral-950 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-400 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Redirecting to Payment..."
                  : "Continue to Payment"}
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-400">
                <LockOutlined />
                Secure payment powered by Stripe
              </div>

            </div>

            {/* Security */}
            <div className="mt-8 rounded-2xl bg-neutral-50 p-4">

              <div className="flex gap-3">

                <CheckCircleFilled className="mt-0.5 text-green-500" />

                <div>
                  <p className="text-sm font-bold text-neutral-950">
                    Secure Checkout
                  </p>

                  <p className="mt-1 text-xs leading-5 text-neutral-500">
                    Your payment information is encrypted
                    and securely processed by Stripe.
                  </p>
                </div>

              </div>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}