"use client";

import Link from "next/link";
import { use } from "react";
import { ArrowLeftOutlined, CheckCircleOutlined, ClockCircleOutlined, CreditCardOutlined, EnvironmentOutlined, MailOutlined, PhoneOutlined, ShoppingOutlined} from "@ant-design/icons";
import { orders } from "@/data/orders";

const orderStatusStyles = {
    Pending: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    Processing: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
    Shipped: "bg-violet-50 text-violet-700 ring-1 ring-violet-200",
    Delivered: "bg-green-50 text-green-700 ring-1 ring-green-200",
    Cancelled: "bg-red-50 text-red-700 ring-1 ring-red-200",
};

const paymentStatusStyles = {
    Paid: "bg-green-50 text-green-700 ring-1 ring-green-200",
    Pending: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    Failed: "bg-red-50 text-red-700 ring-1 ring-red-200",
    Refunded: "bg-neutral-100 text-neutral-600 ring-1 ring-neutral-200",
};

export default function OrderDetailsPage({ params }) {
    const { orderId } = use(params);

    const order = orders.find((item) => item.id === decodeURIComponent(orderId));

    if (!order) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-6">

                <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">

                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-100 text-xl text-neutral-400">
                        <ShoppingOutlined />
                    </div>

                    <h1 className="mt-5 text-xl font-black text-neutral-950">
                        Order Not Found
                    </h1>

                    <p className="mt-2 text-sm text-neutral-500">
                        The order you're looking for doesn't exist.
                    </p>

                    <Link
                        href="/admin/orders"
                        className="mt-6 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-neutral-950 px-5 text-sm font-bold text-white transition-all hover:bg-green-500 hover:text-neutral-950"
                    >
                        <ArrowLeftOutlined />Back to Orders
                    </Link>

                </div>

            </main>
        );
    }

    const subtotal = order.items.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    const total = subtotal + order.shippingCost;

    const itemCount = order.items.reduce( (total, item) => total + item.quantity, 0);

    return (
        <main className="min-h-screen bg-neutral-50">

            {/* Header */}

            <div className="border-b border-neutral-200 bg-white">

                <div className="mx-auto max-w-7xl px-6 py-7 lg:px-8">

                    <Link
                        href="/admin/orders"
                        className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-neutral-500 transition-colors hover:text-neutral-950"
                    >
                        <ArrowLeftOutlined />
                        Back to Orders
                    </Link>

                    <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                        <div>

                            <p className="text-xs font-black uppercase tracking-[0.2em] text-green-600">
                                Order Details
                            </p>

                            <h1 className="mt-2 text-3xl font-black tracking-tight text-neutral-950">
                                #{order.id}
                            </h1>

                            <p className="mt-2 text-sm text-neutral-500">
                                Placed on {order.date}
                            </p>

                        </div>

                        <div className="flex flex-wrap gap-2">

                            <span
                                className={`rounded-full px-3 py-1.5 text-xs font-bold ${orderStatusStyles[order.orderStatus]}`}
                            >
                                {order.orderStatus}
                            </span>

                            <span
                                className={`rounded-full px-3 py-1.5 text-xs font-bold ${paymentStatusStyles[order.paymentStatus]}`}
                            >
                                Payment:{" "}
                                {order.paymentStatus}
                            </span>

                        </div>

                    </div>

                </div>

            </div>

            {/* Content */}

            <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">

                <div className="grid gap-6 lg:grid-cols-3">

                    {/* Main */}

                    <div className="space-y-6 lg:col-span-2">

                        {/* Products */}

                        <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">

                            <div className="border-b border-neutral-200 px-6 py-5">

                                <h2 className="text-lg font-black text-neutral-950">
                                    Ordered Products
                                </h2>

                                <p className="mt-1 text-sm text-neutral-500">
                                    {itemCount}{" "}
                                    {itemCount === 1
                                        ? "item"
                                        : "items"}{" "}
                                    in this order
                                </p>

                            </div>

                            <div className="divide-y divide-neutral-100">

                                {order.items.map(
                                    (item) => (

                                        <div
                                            key={item.id}
                                            className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
                                        >

                                            <div className="flex items-center gap-4">

                                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-400">
                                                    <ShoppingOutlined />
                                                </div>

                                                <div>

                                                    <h3 className="text-sm font-black text-neutral-950">
                                                        {item.name}
                                                    </h3>

                                                    <p className="mt-1 text-xs text-neutral-400">
                                                        {item.category}
                                                    </p>

                                                    <p className="mt-1 text-xs font-semibold text-neutral-500">
                                                        ${item.price.toFixed(2)}{" "}
                                                        ×{" "}
                                                        {item.quantity}
                                                    </p>

                                                </div>

                                            </div>

                                            <p className="text-sm font-black text-neutral-950">
                                                $
                                                {(
                                                    item.price *
                                                    item.quantity
                                                ).toFixed(2)}
                                            </p>

                                        </div>

                                    )
                                )}

                            </div>

                        </section>

                        {/* Customer */}

                        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">

                            <div className="flex items-center gap-3">

                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500">
                                    <CreditCardOutlined />
                                </div>

                                <div>

                                    <h2 className="text-lg font-black text-neutral-950">
                                        Customer Information
                                    </h2>

                                    <p className="text-sm text-neutral-500">
                                        Customer details
                                    </p>

                                </div>

                            </div>

                            <div className="mt-6 grid gap-5 sm:grid-cols-2">

                                <div>

                                    <p className="text-xs font-bold uppercase tracking-wide text-neutral-400">
                                        Name
                                    </p>

                                    <p className="mt-1 text-sm font-bold text-neutral-950">
                                        {order.customer}
                                    </p>

                                </div>

                                <div>

                                    <p className="text-xs font-bold uppercase tracking-wide text-neutral-400">
                                        Email
                                    </p>

                                    <div className="mt-1 flex items-center gap-2 text-sm font-bold text-neutral-950">

                                        <MailOutlined className="text-neutral-400" />

                                        {order.email}

                                    </div>

                                </div>

                                <div>

                                    <p className="text-xs font-bold uppercase tracking-wide text-neutral-400">
                                        Phone
                                    </p>

                                    <div className="mt-1 flex items-center gap-2 text-sm font-bold text-neutral-950">

                                        <PhoneOutlined className="text-neutral-400" />

                                        {order.phone}

                                    </div>

                                </div>

                            </div>

                        </section>

                        {/* Shipping */}

                        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">

                            <div className="flex items-center gap-3">

                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500">
                                    <EnvironmentOutlined />
                                </div>

                                <div>

                                    <h2 className="text-lg font-black text-neutral-950">
                                        Shipping Address
                                    </h2>

                                    <p className="text-sm text-neutral-500">
                                        Delivery information
                                    </p>

                                </div>

                            </div>

                            <div className="mt-6 rounded-xl bg-neutral-50 p-4">

                                <p className="text-sm font-bold text-neutral-950">
                                    {order.shipping.address}
                                </p>

                                <p className="mt-1 text-sm text-neutral-500">
                                    {order.shipping.city},{" "}
                                    {order.shipping.state}{" "}
                                    {order.shipping.zip}
                                </p>

                                <p className="mt-1 text-sm text-neutral-500">
                                    {order.shipping.country}
                                </p>

                            </div>

                        </section>

                    </div>

                    {/* Sidebar */}

                    <aside className="lg:col-span-1">

                        <div className="space-y-6 lg:sticky lg:top-6">

                            {/* Summary */}

                            <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">

                                <h2 className="text-lg font-black text-neutral-950">
                                    Order Summary
                                </h2>

                                <div className="mt-6 space-y-4">

                                    <div className="flex justify-between text-sm">

                                        <span className="text-neutral-500">
                                            Subtotal
                                        </span>

                                        <span className="font-bold text-neutral-950">
                                            $
                                            {subtotal.toFixed(2)}
                                        </span>

                                    </div>

                                    <div className="flex justify-between text-sm">

                                        <span className="text-neutral-500">
                                            Shipping
                                        </span>

                                        <span className="font-bold text-neutral-950">
                                            $
                                            {order.shippingCost.toFixed(
                                                2
                                            )}
                                        </span>

                                    </div>

                                    <div className="border-t border-neutral-200 pt-4">

                                        <div className="flex items-center justify-between">

                                            <span className="text-base font-black text-neutral-950">
                                                Total
                                            </span>

                                            <span className="text-xl font-black text-neutral-950">
                                                ${total.toFixed(2)}
                                            </span>

                                        </div>

                                    </div>

                                </div>

                            </section>

                            {/* Payment */}

                            <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">

                                <div className="flex items-center gap-3">

                                    <CheckCircleOutlined className="text-lg text-green-500" />

                                    <div>

                                        <h2 className="text-base font-black text-neutral-950">
                                            Payment
                                        </h2>

                                        <p className="mt-1 text-xs text-neutral-500">
                                            Payment status
                                        </p>

                                    </div>

                                </div>

                                <div className="mt-4">

                                    <span
                                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${paymentStatusStyles[order.paymentStatus]}`}
                                    >
                                        {order.paymentStatus}
                                    </span>

                                </div>

                            </section>

                            {/* Order Status */}

                            <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">

                                <div className="flex items-center gap-3">

                                    <ClockCircleOutlined className="text-lg text-neutral-400" />

                                    <div>

                                        <h2 className="text-base font-black text-neutral-950">
                                            Order Status
                                        </h2>

                                        <p className="mt-1 text-xs text-neutral-500">
                                            Current order progress
                                        </p>

                                    </div>

                                </div>

                                <div className="mt-4">

                                    <span
                                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${orderStatusStyles[order.orderStatus]}`}
                                    >
                                        {order.orderStatus}
                                    </span>

                                </div>

                            </section>

                        </div>

                    </aside>

                </div>

            </div>

        </main>
    );
}