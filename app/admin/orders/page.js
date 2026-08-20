"use client";

import Link from "next/link";
import { EyeOutlined, SearchOutlined, ShoppingOutlined} from "@ant-design/icons";
import { useMemo, useState } from "react";
import { orders } from "@/data/orders";

const ORDERS_PER_PAGE = 8;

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

export default function AdminOrdersPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);

    const filteredOrders = useMemo(() => {
        return orders.filter((order) => {
            const search = searchTerm.toLowerCase().trim();

            const matchesSearch =
                !search ||
                order.id
                    .toLowerCase()
                    .includes(search) ||
                order.customer
                    .toLowerCase()
                    .includes(search) ||
                order.email
                    .toLowerCase()
                    .includes(search);

            const matchesStatus = statusFilter === "All" || order.orderStatus === statusFilter;

            return ( matchesSearch & matchesStatus);
        });
    }, [searchTerm, statusFilter]);

    const totalPages = Math.ceil(
        filteredOrders.length /
        ORDERS_PER_PAGE
    );

    const paginatedOrders = filteredOrders.slice(
        (currentPage - 1) * ORDERS_PER_PAGE, currentPage*ORDERS_PER_PAGE
    );

    const firstItem = filteredOrders.length === 0 ? 0: (currentPage - 1) * ORDERS_PER_PAGE + 1;

    const lastItem = Math.min(currentPage * ORDERS_PER_PAGE, filteredOrders.length);

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
        setCurrentPage(1);
    };

    const handleStatusChange = (event) => {
        setStatusFilter(event.target.value);
        setCurrentPage(1);
    };

    return (
        <main className="min-h-screen bg-neutral-50">

            {/* Header */}

            <div className="border-b border-neutral-200 bg-white">

                <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                        <div>

                            <p className="text-xs font-black uppercase tracking-[0.2em] text-green-600">
                                Admin
                            </p>

                            <h1 className="mt-2 text-3xl font-black tracking-tight text-neutral-950">
                                Orders
                            </h1>

                            <p className="mt-2 text-sm text-neutral-500">
                                Manage and monitor customer orders.
                            </p>

                        </div>

                        <div className="flex w-fit items-center gap-2 rounded-xl bg-neutral-100 px-4 py-2.5 text-sm font-bold text-neutral-700">

                            <ShoppingOutlined />

                            {orders.length} Orders

                        </div>

                    </div>

                </div>

            </div>

            {/* Content */}

            <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">

                {/* Toolbar */}

                <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">

                    {/* Search */}

                    <div className="relative w-full lg:max-w-md">

                        <SearchOutlined className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-neutral-400" />

                        <input
                            type="text"
                            value={searchTerm}
                            onChange={handleSearchChange}
                            placeholder="Search order, customer..."
                            className="h-12 w-full rounded-xl border border-neutral-200 bg-white pl-11 pr-4 text-sm font-medium text-neutral-950 outline-none transition-all placeholder:text-neutral-400 focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                        />

                    </div>

                    {/* Filter */}

                    <select
                        value={statusFilter}
                        onChange={handleStatusChange}
                        className="h-12 cursor-pointer rounded-xl border border-neutral-200 bg-white px-4 text-sm font-bold text-neutral-700 outline-none transition-all focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                    >

                        <option value="All">
                            All Orders
                        </option>

                        <option value="Pending">
                            Pending
                        </option>

                        <option value="Processing">
                            Processing
                        </option>

                        <option value="Shipped">
                            Shipped
                        </option>

                        <option value="Delivered">
                            Delivered
                        </option>

                        <option value="Cancelled">
                            Cancelled
                        </option>

                    </select>

                </div>

                {/* Desktop Table */}

                <div className="hidden overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm lg:block">

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead>

                                <tr className="border-b border-neutral-200 bg-neutral-50">

                                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Order
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Customer
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Items
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Total
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Payment
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Status
                                    </th>

                                    <th className="px-6 py-4 text-right text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Action
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {paginatedOrders.map((order) => {

                                    const itemCount =
                                        order.items.reduce(
                                            (total, item) =>
                                                total + item.quantity,
                                            0
                                        );

                                    const subtotal =
                                        order.items.reduce(
                                            (total, item) =>
                                                total +
                                                item.price *
                                                item.quantity,
                                            0
                                        );

                                    const total =
                                        subtotal +
                                        order.shippingCost;

                                    return (
                                        <tr
                                            key={order.id}
                                            className="border-b border-neutral-100 transition-colors last:border-0 hover:bg-neutral-50"
                                        >

                                            <td className="px-6 py-5">

                                                <p className="text-sm font-black text-neutral-950">
                                                    #{order.id}
                                                </p>

                                                <p className="mt-1 text-xs text-neutral-400">
                                                    {order.date}
                                                </p>

                                            </td>

                                            <td className="px-6 py-5">

                                                <p className="text-sm font-bold text-neutral-900">
                                                    {order.customer}
                                                </p>

                                                <p className="mt-1 text-xs text-neutral-400">
                                                    {order.email}
                                                </p>

                                            </td>

                                            <td className="px-6 py-5">

                                                <span className="text-sm font-semibold text-neutral-600">
                                                    {itemCount}{" "}
                                                    {itemCount === 1
                                                        ? "item"
                                                        : "items"}
                                                </span>

                                            </td>

                                            <td className="px-6 py-5">

                                                <span className="text-sm font-black text-neutral-950">
                                                    ${total.toFixed(2)}
                                                </span>

                                            </td>

                                            <td className="px-6 py-5">

                                                <span
                                                    className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${paymentStatusStyles[order.paymentStatus]}`}
                                                >
                                                    {order.paymentStatus}
                                                </span>

                                            </td>

                                            <td className="px-6 py-5">

                                                <span
                                                    className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${orderStatusStyles[order.orderStatus]}`}
                                                >
                                                    {order.orderStatus}
                                                </span>

                                            </td>

                                            <td className="px-6 py-5 text-right">

                                                <Link
                                                    href={`/admin/orders/${order.id}`}
                                                    className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 px-3 text-xs font-bold text-neutral-600 transition-all hover:border-neutral-300 hover:bg-neutral-100 hover:text-neutral-950"
                                                >

                                                    <EyeOutlined />

                                                    View

                                                </Link>

                                            </td>

                                        </tr>
                                    );
                                })}

                            </tbody>

                        </table>

                    </div>

                </div>

                {/* Mobile Cards */}

                <div className="space-y-4 lg:hidden">

                    {paginatedOrders.map((order) => {

                        const itemCount =
                            order.items.reduce(
                                (total, item) =>
                                    total + item.quantity,
                                0
                            );

                        const subtotal =
                            order.items.reduce(
                                (total, item) =>
                                    total +
                                    item.price *
                                    item.quantity,
                                0
                            );

                        const total =
                            subtotal +
                            order.shippingCost;

                        return (
                            <div
                                key={order.id}
                                className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
                            >

                                <div className="flex items-start justify-between gap-4">

                                    <div>

                                        <p className="text-sm font-black text-neutral-950">
                                            #{order.id}
                                        </p>

                                        <p className="mt-1 text-xs text-neutral-400">
                                            {order.date}
                                        </p>

                                    </div>

                                    <span
                                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${orderStatusStyles[order.orderStatus]}`}
                                    >
                                        {order.orderStatus}
                                    </span>

                                </div>

                                <div className="mt-5 border-t border-neutral-100 pt-4">

                                    <p className="text-sm font-bold text-neutral-900">
                                        {order.customer}
                                    </p>

                                    <p className="mt-1 text-xs text-neutral-400">
                                        {order.email}
                                    </p>

                                </div>

                                <div className="mt-4 grid grid-cols-3 gap-3">

                                    <div>

                                        <p className="text-[11px] font-bold uppercase text-neutral-400">
                                            Items
                                        </p>

                                        <p className="mt-1 text-sm font-black text-neutral-950">
                                            {itemCount}
                                        </p>

                                    </div>

                                    <div>

                                        <p className="text-[11px] font-bold uppercase text-neutral-400">
                                            Total
                                        </p>

                                        <p className="mt-1 text-sm font-black text-neutral-950">
                                            ${total.toFixed(2)}
                                        </p>

                                    </div>

                                    <div>

                                        <p className="text-[11px] font-bold uppercase text-neutral-400">
                                            Payment
                                        </p>

                                        <span
                                            className={`mt-1 inline-flex rounded-full px-2 py-1 text-[10px] font-bold ${paymentStatusStyles[order.paymentStatus]}`}
                                        >
                                            {order.paymentStatus}
                                        </span>

                                    </div>

                                </div>

                                <Link
                                    href={`/admin/orders/${order.id}`}
                                    className="mt-5 flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-neutral-200 text-sm font-bold text-neutral-600 transition-all hover:bg-neutral-100 hover:text-neutral-950"
                                >

                                    <EyeOutlined />

                                    View Order

                                </Link>

                            </div>
                        );
                    })}

                </div>

                {/* Empty State */}

                {filteredOrders.length === 0 && (

                    <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-16 text-center">

                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-100 text-xl text-neutral-400">
                            <ShoppingOutlined />
                        </div>

                        <h2 className="mt-5 text-lg font-black text-neutral-950">
                            No orders found
                        </h2>

                        <p className="mt-2 text-sm text-neutral-500">
                            Try changing your search or filter.
                        </p>

                    </div>

                )}

                {/* Pagination */}

                {totalPages > 1 && (

                    <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">

                        <p className="text-sm font-medium text-neutral-500">

                            Showing{" "}

                            <span className="font-bold text-neutral-950">
                                {firstItem}
                            </span>

                            {" - "}

                            <span className="font-bold text-neutral-950">
                                {lastItem}
                            </span>

                            {" of "}

                            <span className="font-bold text-neutral-950">
                                {filteredOrders.length}
                            </span>

                            {" orders"}

                        </p>

                        <div className="flex items-center gap-2">

                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    setCurrentPage(
                                        (page) =>
                                            Math.max(
                                                1,
                                                page - 1
                                            )
                                    )
                                }
                                className="h-9 cursor-pointer rounded-lg border border-neutral-200 px-3 text-sm font-bold text-neutral-600 transition-all hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Previous
                            </button>

                            <div className="flex items-center gap-1">

                                {Array.from(
                                    {
                                        length: totalPages,
                                    },
                                    (_, index) =>
                                        index + 1
                                ).map((page) => (

                                    <button
                                        key={page}
                                        type="button"
                                        onClick={() =>
                                            setCurrentPage(page)
                                        }
                                        className={`flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-lg px-2 text-sm font-bold transition-all ${currentPage === page
                                                ? "bg-green-500 text-neutral-950 shadow-sm"
                                                : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
                                            }`}
                                    >
                                        {page}
                                    </button>

                                ))}

                            </div>

                            <button
                                type="button"
                                disabled={
                                    currentPage ===
                                    totalPages
                                }
                                onClick={() =>
                                    setCurrentPage(
                                        (page) =>
                                            Math.min(
                                                totalPages,
                                                page + 1
                                            )
                                    )
                                }
                                className="h-9 cursor-pointer rounded-lg border border-neutral-200 px-3 text-sm font-bold text-neutral-600 transition-all hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                            </button>

                        </div>

                    </div>

                )}

            </div>

        </main>
    );
}