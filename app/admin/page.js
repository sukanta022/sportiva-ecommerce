"use client";

import Link from "next/link";

import {
  ArrowUpOutlined,
  ArrowRightOutlined,
  ShoppingOutlined,
  UserOutlined,
  DollarOutlined,
  AppstoreOutlined,
  MoreOutlined,
} from "@ant-design/icons";

const stats = [
  {
    title: "Total Revenue",
    value: "$24,680",
    change: "+12.5%",
    icon: DollarOutlined,
  },
  {
    title: "Total Orders",
    value: "1,248",
    change: "+8.2%",
    icon: ShoppingOutlined,
  },
  {
    title: "Total Customers",
    value: "3,642",
    change: "+14.4%",
    icon: UserOutlined,
  },
  {
    title: "Total Products",
    value: "248",
    change: "+5.7%",
    icon: AppstoreOutlined,
  },
];

const recentOrders = [
  {
    id: "#SP-1048",
    customer: "John Smith",
    date: "Aug 14, 2026",
    amount: "$129.00",
    status: "Paid",
  },
  {
    id: "#SP-1047",
    customer: "Sarah Wilson",
    date: "Aug 14, 2026",
    amount: "$89.00",
    status: "Processing",
  },
  {
    id: "#SP-1046",
    customer: "Michael Brown",
    date: "Aug 13, 2026",
    amount: "$245.00",
    status: "Paid",
  },
  {
    id: "#SP-1045",
    customer: "Emma Davis",
    date: "Aug 13, 2026",
    amount: "$74.00",
    status: "Shipped",
  },
  {
    id: "#SP-1044",
    customer: "David Miller",
    date: "Aug 12, 2026",
    amount: "$189.00",
    status: "Paid",
  },
];

export default function AdminDashboard() {
  return (
    <main >

      {/* Header */}
      <header className="border-b border-neutral-200 bg-white">
        <div className="flex min-h-20 items-center justify-between gap-4 px-5 sm:px-8">

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-600">
              Overview
            </p>

            <h1 className="mt-1 text-2xl font-black tracking-tight text-neutral-950 sm:text-3xl">
              Dashboard
            </h1>
          </div>

          <div className="hidden items-center gap-3 sm:flex">

            <div className="text-right">
              <p className="text-sm font-bold text-neutral-950">
                Admin
              </p>

              <p className="text-xs text-neutral-400">
                Store Manager
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-sm font-black text-white">
              A
            </div>

          </div>

        </div>
      </header>

      {/* Content */}
      <div className="px-5 py-8 sm:px-8 lg:py-10">

        {/* Welcome */}
        <div className="mb-8">

          <h2 className="text-xl font-black text-neutral-950">
            Welcome back, Admin 👋
          </h2>

          <p className="mt-1 text-sm text-neutral-500">
            Here's what's happening with your store today.
          </p>

        </div>

        {/* Stats */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="group rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                <div className="flex items-start justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700 transition-colors group-hover:bg-green-500 group-hover:text-neutral-950">
                    <Icon />
                  </div>

                  <span className="flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-600">
                    <ArrowUpOutlined />
                    {stat.change}
                  </span>

                </div>

                <p className="mt-5 text-sm font-medium text-neutral-500">
                  {stat.title}
                </p>

                <p className="mt-1 text-2xl font-black tracking-tight text-neutral-950">
                  {stat.value}
                </p>

              </div>
            );
          })}

        </div>

        {/* Bottom Grid */}
        <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_340px]">

          {/* Recent Orders */}
          <section className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">

            <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-5 sm:px-6">

              <div>
                <h2 className="font-black text-neutral-950">
                  Recent Orders
                </h2>

                <p className="mt-1 text-xs text-neutral-400">
                  Latest customer orders
                </p>
              </div>

              <Link
                href="/admin/orders"
                className="flex cursor-pointer items-center gap-1 text-xs font-bold text-neutral-600 transition-colors hover:text-green-600"
              >
                View all
                <ArrowRightOutlined />
              </Link>

            </div>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">

              <table className="w-full text-left">

                <thead>
                  <tr className="border-b border-neutral-100 text-xs uppercase tracking-wider text-neutral-400">
                    <th className="px-6 py-4 font-bold">
                      Order
                    </th>

                    <th className="px-6 py-4 font-bold">
                      Customer
                    </th>

                    <th className="px-6 py-4 font-bold">
                      Date
                    </th>

                    <th className="px-6 py-4 font-bold">
                      Amount
                    </th>

                    <th className="px-6 py-4 font-bold">
                      Status
                    </th>

                    <th className="px-6 py-4" />
                  </tr>
                </thead>

                <tbody>
                  {recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-neutral-100 last:border-0 transition-colors hover:bg-neutral-50"
                    >
                      <td className="px-6 py-4 text-sm font-bold text-neutral-950">
                        {order.id}
                      </td>

                      <td className="px-6 py-4 text-sm font-medium text-neutral-600">
                        {order.customer}
                      </td>

                      <td className="px-6 py-4 text-xs text-neutral-400">
                        {order.date}
                      </td>

                      <td className="px-6 py-4 text-sm font-black text-neutral-950">
                        {order.amount}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                            order.status === "Paid"
                              ? "bg-green-50 text-green-600"
                              : order.status === "Processing"
                                ? "bg-yellow-50 text-yellow-600"
                                : "bg-blue-50 text-blue-600"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
                        >
                          <MoreOutlined />
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>

            </div>

            {/* Mobile Orders */}
            <div className="divide-y divide-neutral-100 md:hidden">

              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >

                  <div className="min-w-0">

                    <p className="text-sm font-bold text-neutral-950">
                      {order.id}
                    </p>

                    <p className="mt-1 truncate text-xs text-neutral-500">
                      {order.customer}
                    </p>

                    <p className="mt-1 text-[11px] text-neutral-400">
                      {order.date}
                    </p>

                  </div>

                  <div className="text-right">

                    <p className="text-sm font-black text-neutral-950">
                      {order.amount}
                    </p>

                    <span
                      className={`mt-1 inline-block rounded-full px-2 py-1 text-[9px] font-bold ${
                        order.status === "Paid"
                          ? "bg-green-50 text-green-600"
                          : order.status === "Processing"
                            ? "bg-yellow-50 text-yellow-600"
                            : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      {order.status}
                    </span>

                  </div>

                </div>
              ))}

            </div>

          </section>

          {/* Quick Actions */}
          <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6">

            <h2 className="font-black text-neutral-950">
              Quick Actions
            </h2>

            <p className="mt-1 text-xs text-neutral-400">
              Manage your store quickly
            </p>

            <div className="mt-6 space-y-3">

              <Link
                href="/admin/products"
                className="group flex cursor-pointer items-center justify-between rounded-xl border border-neutral-200 p-4 transition-all duration-300 hover:border-green-500 hover:bg-green-50"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 transition-colors group-hover:bg-green-500 group-hover:text-neutral-950">
                    <ShoppingOutlined />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-neutral-950">
                      Manage Products
                    </p>

                    <p className="mt-0.5 text-[11px] text-neutral-400">
                      Add or edit products
                    </p>
                  </div>

                </div>

                <ArrowRightOutlined className="text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-green-600" />

              </Link>

              <Link
                href="/admin/orders"
                className="group flex cursor-pointer items-center justify-between rounded-xl border border-neutral-200 p-4 transition-all duration-300 hover:border-green-500 hover:bg-green-50"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 transition-colors group-hover:bg-green-500 group-hover:text-neutral-950">
                    <AppstoreOutlined />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-neutral-950">
                      Manage Orders
                    </p>

                    <p className="mt-0.5 text-[11px] text-neutral-400">
                      View customer orders
                    </p>
                  </div>

                </div>

                <ArrowRightOutlined className="text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-green-600" />

              </Link>

              <Link
                href="/admin/customers"
                className="group flex cursor-pointer items-center justify-between rounded-xl border border-neutral-200 p-4 transition-all duration-300 hover:border-green-500 hover:bg-green-50"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 transition-colors group-hover:bg-green-500 group-hover:text-neutral-950">
                    <UserOutlined />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-neutral-950">
                      View Customers
                    </p>

                    <p className="mt-0.5 text-[11px] text-neutral-400">
                      Manage customer accounts
                    </p>
                  </div>

                </div>

                <ArrowRightOutlined className="text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-green-600" />

              </Link>

            </div>

          </section>

        </div>

      </div>

    </main>
  );
}