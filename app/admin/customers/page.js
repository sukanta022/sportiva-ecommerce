"use client";

import Link from "next/link";
import {
    EyeOutlined,
    UserOutlined,
} from "@ant-design/icons";
import { useMemo, useState } from "react";

import { customers } from "@/data/customers";

import AdminToolbar from "@/components/admin/AdminToolbar";
import AdminPagination from "@/components/admin/AdminPagination";

const CUSTOMERS_PER_PAGE = 8;

const statusStyles = {
    Active:
        "bg-green-50 text-green-700 ring-1 ring-green-200",
    Inactive:
        "bg-neutral-100 text-neutral-600 ring-1 ring-neutral-200",
};

const filterOptions = [
    {
        value: "All",
        label: "All Customers",
    },
    {
        value: "Active",
        label: "Active",
    },
    {
        value: "Inactive",
        label: "Inactive",
    },
];

export default function AdminCustomersPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);

    /* -----------------------------
       Filter Customers
    ----------------------------- */

    const filteredCustomers = useMemo(() => {
        const search = searchTerm
            .toLowerCase()
            .trim();

        return customers.filter((customer) => {
            const matchesSearch =
                !search ||
                customer.name
                    .toLowerCase()
                    .includes(search) ||
                customer.email
                    .toLowerCase()
                    .includes(search);

            const matchesStatus =
                statusFilter === "All" ||
                customer.status === statusFilter;

            return (
                matchesSearch &&
                matchesStatus
            );
        });
    }, [searchTerm, statusFilter]);

    /* -----------------------------
       Pagination
    ----------------------------- */

    const paginatedCustomers =
        filteredCustomers.slice(
            (currentPage - 1) *
                CUSTOMERS_PER_PAGE,
            currentPage *
                CUSTOMERS_PER_PAGE
        );

    /* -----------------------------
       Search Handler
    ----------------------------- */

    const handleSearchChange = (value) => {
        setSearchTerm(value);
        setCurrentPage(1);
    };

    /* -----------------------------
       Filter Handler
    ----------------------------- */

    const handleStatusChange = (value) => {
        setStatusFilter(value);
        setCurrentPage(1);
    };

    /* -----------------------------
       Page Handler
    ----------------------------- */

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
                                Customers
                            </h1>

                            <p className="mt-2 text-sm text-neutral-500">
                                Manage and monitor your store customers.
                            </p>

                        </div>

                        <div className="flex w-fit items-center gap-2 rounded-xl bg-neutral-100 px-4 py-2.5 text-sm font-bold text-neutral-700">

                            <UserOutlined />

                            {customers.length} Customers

                        </div>

                    </div>

                </div>

            </div>

            {/* Content */}

            <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">

                {/* Reusable Toolbar */}

                <AdminToolbar
                    search={{
                        value: searchTerm,
                        onChange:
                            handleSearchChange,
                        placeholder:
                            "Search customer...",
                    }}
                    filter={{
                        value: statusFilter,
                        onChange:
                            handleStatusChange,
                        options: filterOptions,
                        placeholder:
                            "Filter customers",
                    }}
                    totalItems={
                        filteredCustomers.length
                    }
                    totalLabel="customers"
                />

                {/* Desktop Table */}

                <div className="hidden overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm lg:block">

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead>

                                <tr className="border-b border-neutral-200 bg-neutral-50">

                                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Customer
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Orders
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Total Spent
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Status
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Joined
                                    </th>

                                    <th className="px-6 py-4 text-right text-xs font-black uppercase tracking-wider text-neutral-500">
                                        Action
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {paginatedCustomers.map(
                                    (customer) => (
                                        <tr
                                            key={
                                                customer.id
                                            }
                                            className="border-b border-neutral-100 transition-colors last:border-0 hover:bg-neutral-50"
                                        >

                                            {/* Customer */}

                                            <td className="px-6 py-5">

                                                <div className="flex items-center gap-4">

                                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-black text-green-700">
                                                        {getInitials(
                                                            customer.name
                                                        )}
                                                    </div>

                                                    <div>

                                                        <p className="text-sm font-black text-neutral-950">
                                                            {
                                                                customer.name
                                                            }
                                                        </p>

                                                        <p className="mt-1 text-xs text-neutral-400">
                                                            {
                                                                customer.email
                                                            }
                                                        </p>

                                                    </div>

                                                </div>

                                            </td>

                                            {/* Orders */}

                                            <td className="px-6 py-5">

                                                <span className="text-sm font-bold text-neutral-700">
                                                    {
                                                        customer.totalOrders
                                                    }
                                                </span>

                                            </td>

                                            {/* Total Spent */}

                                            <td className="px-6 py-5">

                                                <span className="text-sm font-black text-neutral-950">
                                                    $
                                                    {customer.totalSpent.toFixed(
                                                        2
                                                    )}
                                                </span>

                                            </td>

                                            {/* Status */}

                                            <td className="px-6 py-5">

                                                <span
                                                    className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${statusStyles[
                                                        customer.status
                                                    ]}`}
                                                >
                                                    {
                                                        customer.status
                                                    }
                                                </span>

                                            </td>

                                            {/* Joined */}

                                            <td className="px-6 py-5">

                                                <span className="text-sm font-medium text-neutral-600">
                                                    {
                                                        customer.joinedAt
                                                    }
                                                </span>

                                            </td>

                                            {/* Action */}

                                            <td className="px-6 py-5 text-right">

                                                <Link
                                                    href={`/admin/customers/${customer.id}`}
                                                    className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 px-3 text-xs font-bold text-neutral-600 transition-all hover:border-neutral-300 hover:bg-neutral-100 hover:text-neutral-950"
                                                >

                                                    <EyeOutlined />

                                                    View

                                                </Link>

                                            </td>

                                        </tr>
                                    )
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

                {/* Mobile Cards */}

                <div className="space-y-4 lg:hidden">

                    {paginatedCustomers.map(
                        (customer) => (
                            <div
                                key={
                                    customer.id
                                }
                                className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
                            >

                                <div className="flex items-start justify-between gap-4">

                                    <div className="flex min-w-0 items-center gap-3">

                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-black text-green-700">
                                            {getInitials(
                                                customer.name
                                            )}
                                        </div>

                                        <div className="min-w-0">

                                            <p className="truncate text-sm font-black text-neutral-950">
                                                {
                                                    customer.name
                                                }
                                            </p>

                                            <p className="mt-1 truncate text-xs text-neutral-400">
                                                {
                                                    customer.email
                                                }
                                            </p>

                                        </div>

                                    </div>

                                    <span
                                        className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ${statusStyles[
                                            customer.status
                                        ]}`}
                                    >
                                        {
                                            customer.status
                                        }
                                    </span>

                                </div>

                                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-neutral-100 pt-4">

                                    <div>

                                        <p className="text-[11px] font-bold uppercase text-neutral-400">
                                            Orders
                                        </p>

                                        <p className="mt-1 text-sm font-black text-neutral-950">
                                            {
                                                customer.totalOrders
                                            }
                                        </p>

                                    </div>

                                    <div>

                                        <p className="text-[11px] font-bold uppercase text-neutral-400">
                                            Spent
                                        </p>

                                        <p className="mt-1 text-sm font-black text-neutral-950">
                                            $
                                            {customer.totalSpent.toFixed(
                                                2
                                            )}
                                        </p>

                                    </div>

                                    <div>

                                        <p className="text-[11px] font-bold uppercase text-neutral-400">
                                            Joined
                                        </p>

                                        <p className="mt-1 text-sm font-bold text-neutral-700">
                                            {
                                                customer.joinedAt
                                            }
                                        </p>

                                    </div>

                                </div>

                                <Link
                                    href={`/admin/customers/${customer.id}`}
                                    className="mt-5 flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-neutral-200 text-sm font-bold text-neutral-600 transition-all hover:bg-neutral-100 hover:text-neutral-950"
                                >

                                    <EyeOutlined />

                                    View Customer

                                </Link>

                            </div>
                        )
                    )}

                </div>

                {/* Empty State */}

                {filteredCustomers.length ===
                    0 && (
                    <div className="rounded-2xl border border-neutral-200 bg-white px-6 py-16 text-center">

                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-100 text-xl text-neutral-400">

                            <UserOutlined />

                        </div>

                        <h2 className="mt-5 text-lg font-black text-neutral-950">
                            No customers found
                        </h2>

                        <p className="mt-2 text-sm text-neutral-500">
                            Try changing your
                            search or filter.
                        </p>

                    </div>
                )}

                {/* Reusable Pagination */}

                <AdminPagination
                    currentPage={currentPage}
                    totalItems={
                        filteredCustomers.length
                    }
                    itemsPerPage={
                        CUSTOMERS_PER_PAGE
                    }
                    onPageChange={
                        handlePageChange
                    }
                />

            </div>

        </main>
    );
}

/* -----------------------------
   Helpers
----------------------------- */

function getInitials(name) {
    return name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}