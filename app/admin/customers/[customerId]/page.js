"use client";

import Link from "next/link";
import { use } from "react";
import {
    ArrowLeftOutlined,
    MailOutlined,
    PhoneOutlined,
    CalendarOutlined,
    ShoppingOutlined,
    DollarOutlined,
    UserOutlined,
} from "@ant-design/icons";

import { customers } from "@/data/customers";

const statusStyles = {
    Active: "bg-green-50 text-green-700 ring-1 ring-green-200",
    Inactive: "bg-neutral-100 text-neutral-600 ring-1 ring-neutral-200",
};

export default function CustomerDetailsPage({ params }) {
    const { customerId } = use(params);

    const customer = customers.find(
        (item) => String(item.id) === String(customerId)
    );

    /* Customer Not Found */

    if (!customer) {
        return (
            <main className="min-h-screen bg-neutral-50">
                <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6">

                    <div className="w-full rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-sm">

                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-neutral-100 text-2xl text-neutral-400">
                            <UserOutlined />
                        </div>

                        <h1 className="mt-5 text-2xl font-black text-neutral-950">
                            Customer Not Found
                        </h1>

                        <p className="mt-2 text-sm text-neutral-500">
                            The customer you are looking for does not exist.
                        </p>

                        <Link
                            href="/admin/customers"
                            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-green-500 px-5 text-sm font-bold text-neutral-950 transition-all hover:bg-green-400"
                        >
                            <ArrowLeftOutlined />
                            Back to Customers
                        </Link>

                    </div>

                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-neutral-50">

            {/* Header */}

            <div className="border-b border-neutral-200 bg-white">

                <div className="mx-auto max-w-7xl px-6 py-7 lg:px-8">

                    <Link
                        href="/admin/customers"
                        className="inline-flex items-center gap-2 text-sm font-bold text-neutral-500 transition-colors hover:text-neutral-950"
                    >
                        <ArrowLeftOutlined />
                        Back to Customers
                    </Link>

                    <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                        <div className="flex items-center gap-4">

                            {/* Avatar */}

                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-xl font-black text-green-700">
                                {getInitials(customer.name)}
                            </div>

                            <div>

                                <div className="flex flex-wrap items-center gap-3">

                                    <h1 className="text-2xl font-black tracking-tight text-neutral-950 sm:text-3xl">
                                        {customer.name}
                                    </h1>

                                    <span
                                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusStyles[customer.status]}`}
                                    >
                                        {customer.status}
                                    </span>

                                </div>

                                <p className="mt-1 text-sm text-neutral-500">
                                    Customer ID: #{customer.id}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* Content */}

            <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">

                <div className="grid gap-6 lg:grid-cols-3">

                    {/* LEFT SIDE */}

                    <div className="space-y-6 lg:col-span-2">

                        {/* Overview */}

                        <section className="rounded-2xl border border-neutral-200 bg-white shadow-sm">

                            <div className="border-b border-neutral-100 px-6 py-5">

                                <h2 className="text-lg font-black text-neutral-950">
                                    Customer Overview
                                </h2>

                                <p className="mt-1 text-sm text-neutral-500">
                                    Basic information about this customer.
                                </p>

                            </div>

                            <div className="grid gap-6 p-6 sm:grid-cols-2">

                                <InfoItem
                                    icon={<MailOutlined />}
                                    label="Email"
                                    value={customer.email}
                                />

                                <InfoItem
                                    icon={<PhoneOutlined />}
                                    label="Phone"
                                    value={
                                        customer.phone ||
                                        "Not provided"
                                    }
                                />

                                <InfoItem
                                    icon={<CalendarOutlined />}
                                    label="Joined"
                                    value={customer.joinedAt}
                                />

                                <InfoItem
                                    icon={<UserOutlined />}
                                    label="Status"
                                    value={customer.status}
                                />

                            </div>

                        </section>

                        {/* Statistics */}

                        <section>

                            <div className="mb-4">

                                <h2 className="text-lg font-black text-neutral-950">
                                    Customer Statistics
                                </h2>

                                <p className="mt-1 text-sm text-neutral-500">
                                    Overview of customer activity.
                                </p>

                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">

                                <StatCard
                                    icon={<ShoppingOutlined />}
                                    label="Total Orders"
                                    value={customer.totalOrders}
                                />

                                <StatCard
                                    icon={<DollarOutlined />}
                                    label="Total Spent"
                                    value={`$${customer.totalSpent.toFixed(
                                        2
                                    )}`}
                                />

                            </div>

                        </section>

                        {/* Order Activity */}

                        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">

                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                                <div>

                                    <h2 className="text-lg font-black text-neutral-950">
                                        Order Activity
                                    </h2>

                                    <p className="mt-1 text-sm text-neutral-500">
                                        Customer purchase activity summary.
                                    </p>

                                </div>

                                <Link
                                    href="/admin/orders"
                                    className="inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-neutral-200 px-4 text-sm font-bold text-neutral-600 transition-all hover:bg-neutral-100 hover:text-neutral-950"
                                >
                                    <ShoppingOutlined />
                                    View Orders
                                </Link>

                            </div>

                            <div className="mt-6 rounded-xl bg-neutral-50 p-5">

                                <div className="flex items-center justify-between">

                                    <div>

                                        <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                                            Orders placed
                                        </p>

                                        <p className="mt-2 text-2xl font-black text-neutral-950">
                                            {customer.totalOrders}
                                        </p>

                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-lg text-neutral-500 shadow-sm">
                                        <ShoppingOutlined />
                                    </div>

                                </div>

                            </div>

                        </section>

                    </div>

                    {/* RIGHT SIDE */}

                    <div className="space-y-6">

                        {/* Profile Card */}

                        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">

                            <div className="flex flex-col items-center text-center">

                                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-2xl font-black text-green-700">
                                    {getInitials(customer.name)}
                                </div>

                                <h2 className="mt-4 text-xl font-black text-neutral-950">
                                    {customer.name}
                                </h2>

                                <p className="mt-1 break-all text-sm text-neutral-500">
                                    {customer.email}
                                </p>

                                <span
                                    className={`mt-4 rounded-full px-4 py-1.5 text-xs font-bold ${statusStyles[customer.status]}`}
                                >
                                    {customer.status}
                                </span>

                            </div>

                            <div className="mt-6 border-t border-neutral-100 pt-6">

                                <div className="space-y-4">

                                    <DetailRow
                                        label="Customer ID"
                                        value={`#${customer.id}`}
                                    />

                                    <DetailRow
                                        label="Joined"
                                        value={customer.joinedAt}
                                    />

                                    <DetailRow
                                        label="Orders"
                                        value={customer.totalOrders}
                                    />

                                    <DetailRow
                                        label="Total Spent"
                                        value={`$${customer.totalSpent.toFixed(
                                            2
                                        )}`}
                                    />

                                </div>

                            </div>

                        </section>

                        {/* Contact Card */}

                        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">

                            <h2 className="text-base font-black text-neutral-950">
                                Contact Information
                            </h2>

                            <div className="mt-5 space-y-4">

                                <div className="flex items-start gap-3">

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-sm text-neutral-500">
                                        <MailOutlined />
                                    </div>

                                    <div className="min-w-0">

                                        <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                                            Email
                                        </p>

                                        <p className="mt-1 break-all text-sm font-semibold text-neutral-700">
                                            {customer.email}
                                        </p>

                                    </div>

                                </div>

                                <div className="flex items-start gap-3">

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-sm text-neutral-500">
                                        <PhoneOutlined />
                                    </div>

                                    <div>

                                        <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                                            Phone
                                        </p>

                                        <p className="mt-1 text-sm font-semibold text-neutral-700">
                                            {customer.phone ||
                                                "Not provided"}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </section>

                    </div>

                </div>

            </div>

        </main>
    );
}


/* -------------------------------- */
/* Reusable Components */
/* -------------------------------- */

function InfoItem({ icon, label, value }) {
    return (
        <div className="flex items-start gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500">
                {icon}
            </div>

            <div className="min-w-0">

                <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    {label}
                </p>

                <p className="mt-1 break-all text-sm font-bold text-neutral-800">
                    {value}
                </p>

            </div>

        </div>
    );
}


function StatCard({ icon, label, value }) {
    return (
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                        {label}
                    </p>

                    <p className="mt-2 text-2xl font-black text-neutral-950">
                        {value}
                    </p>

                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-lg text-green-600">
                    {icon}
                </div>

            </div>

        </div>
    );
}


function DetailRow({ label, value }) {
    return (
        <div className="flex items-center justify-between gap-4">

            <span className="text-sm font-medium text-neutral-500">
                {label}
            </span>

            <span className="text-right text-sm font-bold text-neutral-950">
                {value}
            </span>

        </div>
    );
}


function getInitials(name) {
    return name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}