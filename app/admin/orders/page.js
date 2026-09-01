"use client";

import Link from "next/link";
import {
    EyeOutlined,
    ShoppingOutlined,
} from "@ant-design/icons";
import { useMemo, useState } from "react";

import { orders } from "@/data/orders";

import AdminSearch from "@/components/admin/AdminSearch";
import AdminFilter from "@/components/admin/AdminFilter";
import AdminPagination from "@/components/admin/AdminPagination";

const ORDERS_PER_PAGE = 8;

const orderStatusStyles = {
    Pending:
        "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    Processing:
        "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
    Shipped:
        "bg-violet-50 text-violet-700 ring-1 ring-violet-200",
    Delivered:
        "bg-green-50 text-green-700 ring-1 ring-green-200",
    Cancelled:
        "bg-red-50 text-red-700 ring-1 ring-red-200",
};

const paymentStatusStyles = {
    Paid:
        "bg-green-50 text-green-700 ring-1 ring-green-200",
    Pending:
        "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    Failed:
        "bg-red-50 text-red-700 ring-1 ring-red-200",
    Refunded:
        "bg-neutral-100 text-neutral-600 ring-1 ring-neutral-200",
};

const statusOptions = [
    {
        value: "All",
        label: "All Orders",
    },
    {
        value: "Pending",
        label: "Pending",
    },
    {
        value: "Processing",
        label: "Processing",
    },
    {
        value: "Shipped",
        label: "Shipped",
    },
    {
        value: "Delivered",
        label: "Delivered",
    },
    {
        value: "Cancelled",
        label: "Cancelled",
    },
];

export default function AdminOrdersPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] =
        useState("All");
    const [currentPage, setCurrentPage] = useState(1);

    /*
     * SEARCH + FILTER
     */

    const filteredOrders = useMemo(() => {
        const search = searchTerm
            .toLowerCase()
            .trim();

        return orders.filter((order) => {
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

            const matchesStatus =
                statusFilter === "All" ||
                order.orderStatus === statusFilter;

            return (
                matchesSearch &&
                matchesStatus
            );
        });
    }, [searchTerm, statusFilter]);

    /*
     * PAGINATION
     */

    const totalPages = Math.ceil(
        filteredOrders.length /
            ORDERS_PER_PAGE
    );

    const paginatedOrders = useMemo(() => {
        const startIndex =
            (currentPage - 1) *
            ORDERS_PER_PAGE;

        return filteredOrders.slice(
            startIndex,
            startIndex + ORDERS_PER_PAGE
        );
    }, [filteredOrders, currentPage]);

    /*
     * HANDLERS
     */

    const handleSearchChange = (value) => {
        setSearchTerm(value);
        setCurrentPage(1);
    };

    const handleStatusChange = (value) => {
        setStatusFilter(value);
        setCurrentPage(1);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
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

                    <div className="w-full lg:max-w-md">

                        <AdminSearch
                            value={searchTerm}
                            onChange={handleSearchChange}
                            placeholder="Search order, customer..."
                        />

                    </div>

                    <AdminFilter
                        value={statusFilter}
                        onChange={handleStatusChange}
                        options={statusOptions}
                    />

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
                                                total +
                                                item.quantity,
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
                                    total +
                                    item.quantity,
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

                {/* Reusable Pagination */}

                <AdminPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={filteredOrders.length}
                    itemsPerPage={ORDERS_PER_PAGE}
                    itemLabel="orders"
                    onPageChange={handlePageChange}
                />

            </div>

        </main>
    );
}

