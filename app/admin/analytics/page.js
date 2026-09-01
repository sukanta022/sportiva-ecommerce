"use client";

import {
    DollarOutlined,
    ShoppingOutlined,
    UserOutlined,
    RiseOutlined,
    FallOutlined,
    WarningOutlined,
    ArrowUpOutlined,
    ArrowDownOutlined,
} from "@ant-design/icons";

import {
    ResponsiveContainer,
    BarChart,
    Bar,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
} from "recharts";


// =====================================================
// MOCK ANALYTICS DATA
// Backend integration করার সময় এগুলো API থেকে আসবে
// =====================================================

const salesData = [
    {
        name: "Week 1",
        revenue: 3452,
        orders: 45,
    },
    {
        name: "Week 2",
        revenue: 4234,
        orders: 55,
    },
    {
        name: "Week 3",
        revenue: 3210,
        orders: 41,
    },
    {
        name: "Week 4",
        revenue: 4125,
        orders: 53,
    },
];

const orderStatusData = [
    {
        name: "Pending",
        value: 58,
        color: "#f59e0b",
    },
    {
        name: "Processing",
        value: 72,
        color: "#3b82f6",
    },
    {
        name: "Shipped",
        value: 61,
        color: "#8b5cf6",
    },
    {
        name: "Delivered",
        value: 105,
        color: "#22c55e",
    },
    {
        name: "Cancelled",
        value: 28,
        color: "#ef4444",
    },
];

const categoryData = [
    {
        name: "Football",
        revenue: 12450,
        percentage: 50.7,
    },
    {
        name: "Cricket",
        revenue: 6230.5,
        percentage: 25.4,
    },
    {
        name: "Running",
        revenue: 3450.25,
        percentage: 14.1,
    },
    {
        name: "Fitness",
        revenue: 2437.75,
        percentage: 9.8,
    },
];

const topProducts = [
    {
        name: "Nike Phantom GT",
        units: 128,
        revenue: 2560,
        shortName: "NP",
    },
    {
        name: "Adidas Cricket Bat",
        units: 96,
        revenue: 1920,
        shortName: "AC",
    },
    {
        name: "Puma Running Shoes",
        units: 85,
        revenue: 1615,
        shortName: "PR",
    },
    {
        name: "Fitness Dumbbell Set",
        units: 72,
        revenue: 1296,
        shortName: "FD",
    },
    {
        name: "Wilson Tennis Racket",
        units: 65,
        revenue: 975,
        shortName: "WT",
    },
];

const lowStockProducts = [
    {
        name: "Yoga Mat",
        stock: 3,
        shortName: "YM",
    },
    {
        name: "Puma Running Shoes",
        stock: 4,
        shortName: "PR",
    },
    {
        name: "Adidas Cap",
        stock: 5,
        shortName: "AC",
    },
    {
        name: "Cricket Gloves",
        stock: 6,
        shortName: "CG",
    },
    {
        name: "Nike Ankle Socks",
        stock: 7,
        shortName: "NS",
    },
];


// =====================================================
// MAIN PAGE
// =====================================================

export default function AdminAnalyticsPage() {
    return (
        <main className="min-h-screen bg-neutral-50">

            {/* =================================================
                HEADER
            ================================================= */}

            <section className="border-b border-neutral-200 bg-white">

                <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8">

                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

                        <div>

                            <p className="text-xs font-black uppercase tracking-[0.2em] text-green-600">
                                Admin
                            </p>

                            <h1 className="mt-2 text-3xl font-black tracking-tight text-neutral-950">
                                Analytics
                            </h1>

                            <p className="mt-1 text-sm text-neutral-500">
                                Track your store performance and business insights.
                            </p>

                        </div>


                        {/* Date Filter */}

                        <button
                            type="button"
                            className="flex h-11 w-fit cursor-pointer items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 text-sm font-bold text-neutral-700 shadow-sm transition-all hover:border-neutral-300 hover:bg-neutral-50"
                        >

                            <span className="text-neutral-400">
                                Last 30 Days
                            </span>

                            <span className="text-neutral-400">
                                ▾
                            </span>

                        </button>

                    </div>

                </div>

            </section>


            {/* =================================================
                CONTENT
            ================================================= */}

            <section className="mx-auto max-w-7xl px-5 py-7 sm:px-8">


                {/* =================================================
                    KPI CARDS
                ================================================= */}

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    <AnalyticsCard
                        title="Total Revenue"
                        value="$24,568.50"
                        change="12.5%"
                        icon={<DollarOutlined />}
                        iconClass="bg-green-100 text-green-600"
                    />

                    <AnalyticsCard
                        title="Total Orders"
                        value="324"
                        change="8.2%"
                        icon={<ShoppingOutlined />}
                        iconClass="bg-blue-100 text-blue-600"
                    />

                    <AnalyticsCard
                        title="Customers"
                        value="1,286"
                        change="5.4%"
                        icon={<UserOutlined />}
                        iconClass="bg-purple-100 text-purple-600"
                    />

                    <AnalyticsCard
                        title="Avg. Order Value"
                        value="$75.83"
                        change="4.8%"
                        icon={<RiseOutlined />}
                        iconClass="bg-orange-100 text-orange-600"
                    />

                </div>


                {/* =================================================
                    MAIN CHART ROW
                ================================================= */}

                <div className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_1fr]">


                    {/* ===============================
                        SALES OVERVIEW
                    =============================== */}

                    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6">

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                            <div>

                                <h2 className="text-lg font-black text-neutral-950">
                                    Sales Overview
                                </h2>

                                <div className="mt-2 flex items-center gap-5">

                                    <div className="flex items-center gap-2">

                                        <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

                                        <span className="text-xs font-semibold text-neutral-500">
                                            Revenue
                                        </span>

                                    </div>

                                    <div className="flex items-center gap-2">

                                        <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />

                                        <span className="text-xs font-semibold text-neutral-500">
                                            Orders
                                        </span>

                                    </div>

                                </div>

                            </div>


                            {/* Chart Period */}

                            <div className="flex w-fit items-center rounded-lg border border-neutral-200 bg-neutral-50 p-1">

                                <button className="rounded-md px-3 py-1.5 text-xs font-bold text-neutral-500">
                                    7D
                                </button>

                                <button className="rounded-md bg-green-500 px-3 py-1.5 text-xs font-black text-neutral-950 shadow-sm">
                                    30D
                                </button>

                                <button className="rounded-md px-3 py-1.5 text-xs font-bold text-neutral-500">
                                    12M
                                </button>

                            </div>

                        </div>


                        {/* Chart */}

                        <div className="mt-6 h-[330px] w-full">

                            <ResponsiveContainer
                                width="100%"
                                height="100%"
                            >

                                <BarChart
                                    data={salesData}
                                    margin={{
                                        top: 20,
                                        right: 10,
                                        left: 0,
                                        bottom: 5,
                                    }}
                                >

                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                    />

                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{
                                            fontSize: 12,
                                        }}
                                    />

                                    <YAxis
                                        yAxisId="revenue"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{
                                            fontSize: 11,
                                        }}
                                        tickFormatter={(value) =>
                                            `$${value / 1000}K`
                                        }
                                    />

                                    <YAxis
                                        yAxisId="orders"
                                        orientation="right"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{
                                            fontSize: 11,
                                        }}
                                    />

                                    <Tooltip
                                        cursor={{
                                            fill: "rgba(0,0,0,0.03)",
                                        }}
                                        formatter={(value, name) => {

                                            if (name === "Revenue") {
                                                return [
                                                    `$${value.toLocaleString()}`,
                                                    name,
                                                ];
                                            }

                                            return [
                                                value,
                                                name,
                                            ];
                                        }}
                                    />


                                    {/* Revenue Bars */}

                                    <Bar
                                        yAxisId="revenue"
                                        dataKey="revenue"
                                        name="Revenue"
                                        radius={[
                                            7,
                                            7,
                                            0,
                                            0,
                                        ]}
                                        barSize={48}
                                        fill="#22c55e"
                                    />


                                    {/* Orders Line */}

                                    <Line
                                        yAxisId="orders"
                                        type="monotone"
                                        dataKey="orders"
                                        name="Orders"
                                        stroke="#3b82f6"
                                        strokeWidth={3}
                                        dot={{
                                            r: 5,
                                            fill: "#3b82f6",
                                        }}
                                        activeDot={{
                                            r: 7,
                                        }}
                                    />

                                </BarChart>

                            </ResponsiveContainer>

                        </div>

                    </div>


                    {/* ===============================
                        ORDER STATUS
                    =============================== */}

                    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6">

                        <h2 className="text-lg font-black text-neutral-950">
                            Order Status Overview
                        </h2>


                        <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row sm:justify-center">


                            {/* Donut */}

                            <div className="relative h-[240px] w-[240px] shrink-0">

                                <ResponsiveContainer
                                    width="100%"
                                    height="100%"
                                >

                                    <PieChart>

                                        <Pie
                                            data={orderStatusData}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={68}
                                            outerRadius={98}
                                            paddingAngle={2}
                                            stroke="none"
                                        >

                                            {orderStatusData.map(
                                                (entry) => (
                                                    <Cell
                                                        key={entry.name}
                                                        fill={entry.color}
                                                    />
                                                )
                                            )}

                                        </Pie>

                                    </PieChart>

                                </ResponsiveContainer>


                                <div className="absolute inset-0 flex flex-col items-center justify-center">

                                    <span className="text-2xl font-black text-neutral-950">
                                        324
                                    </span>

                                    <span className="text-xs font-semibold text-neutral-400">
                                        Total Orders
                                    </span>

                                </div>

                            </div>


                            {/* Legend */}

                            <div className="w-full max-w-xs space-y-4">

                                {orderStatusData.map(
                                    (status) => {

                                        const percentage =
                                            (
                                                (status.value /
                                                    324) *
                                                100
                                            ).toFixed(1);

                                        return (
                                            <div
                                                key={status.name}
                                                className="flex items-center justify-between gap-3"
                                            >

                                                <div className="flex items-center gap-2">

                                                    <span
                                                        className="h-2.5 w-2.5 rounded-full"
                                                        style={{
                                                            backgroundColor:
                                                                status.color,
                                                        }}
                                                    />

                                                    <span className="text-xs font-semibold text-neutral-600">
                                                        {status.name}
                                                    </span>

                                                </div>

                                                <span className="text-xs font-bold text-neutral-700">
                                                    {status.value}{" "}
                                                    ({percentage}%)
                                                </span>

                                            </div>
                                        );
                                    }
                                )}

                            </div>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    SECOND ROW
                ================================================= */}

                <div className="mt-5 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">


                    {/* ===============================
                        SALES BY CATEGORY
                    =============================== */}

                    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">

                        <h2 className="text-lg font-black text-neutral-950">
                            Sales by Category
                        </h2>

                        <div className="mt-6 space-y-6">

                            {categoryData.map(
                                (category, index) => (

                                    <div key={category.name}>

                                        <div className="mb-2 flex items-center justify-between">

                                            <span className="text-xs font-bold text-neutral-700">
                                                {category.name}
                                            </span>

                                            <span className="text-xs font-bold text-neutral-500">
                                                $
                                                {category.revenue.toLocaleString(
                                                    undefined,
                                                    {
                                                        minimumFractionDigits: 2,
                                                    }
                                                )}
                                            </span>

                                        </div>

                                        <div className="h-2 overflow-hidden rounded-full bg-neutral-100">

                                            <div
                                                className={`h-full rounded-full ${index === 0
                                                        ? "bg-green-500"
                                                        : index === 1
                                                            ? "bg-blue-500"
                                                            : index === 2
                                                                ? "bg-purple-500"
                                                                : "bg-orange-500"
                                                    }`}
                                                style={{
                                                    width: `${category.percentage}%`,
                                                }}
                                            />

                                        </div>

                                        <p className="mt-1 text-right text-[10px] font-semibold text-neutral-400">
                                            {category.percentage}%
                                        </p>

                                    </div>

                                )
                            )}

                        </div>

                    </div>


                    {/* ===============================
                        TOP SELLING PRODUCTS
                    =============================== */}

                    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">

                        <h2 className="text-lg font-black text-neutral-950">
                            Top Selling Products
                        </h2>


                        <div className="mt-5 divide-y divide-neutral-100">

                            {topProducts.map(
                                (product) => (

                                    <div
                                        key={product.name}
                                        className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                                    >

                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-green-100 to-green-300 text-[10px] font-black text-neutral-900">
                                            {product.shortName}
                                        </div>

                                        <div className="min-w-0 flex-1">

                                            <p className="truncate text-xs font-bold text-neutral-800">
                                                {product.name}
                                            </p>

                                            <p className="mt-1 text-[10px] text-neutral-400">
                                                {product.units} units sold
                                            </p>

                                        </div>

                                        <span className="text-xs font-black text-neutral-900">
                                            ${product.revenue.toLocaleString()}
                                        </span>

                                    </div>

                                )
                            )}

                        </div>

                    </div>


                    {/* ===============================
                        LOW STOCK
                    =============================== */}

                    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">

                        <div className="flex items-center justify-between">

                            <h2 className="text-lg font-black text-neutral-950">
                                Low Stock Products
                            </h2>

                            <WarningOutlined className="text-orange-500" />

                        </div>


                        <div className="mt-5 divide-y divide-neutral-100">

                            {lowStockProducts.map(
                                (product) => (

                                    <div
                                        key={product.name}
                                        className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                                    >

                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-[10px] font-black text-neutral-600">
                                            {product.shortName}
                                        </div>

                                        <div className="min-w-0 flex-1">

                                            <p className="truncate text-xs font-bold text-neutral-800">
                                                {product.name}
                                            </p>

                                            <p className="mt-1 text-[10px] font-bold text-red-500">
                                                {product.stock} left
                                            </p>

                                        </div>

                                        <span className="rounded-md bg-orange-50 px-2 py-1 text-[9px] font-black text-orange-600">
                                            Low Stock
                                        </span>

                                    </div>

                                )
                            )}

                        </div>

                    </div>


                    {/* ===============================
                        CUSTOMER OVERVIEW
                    =============================== */}

                    <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">

                        <h2 className="text-lg font-black text-neutral-950">
                            Customer Overview
                        </h2>


                        <div className="mt-5 space-y-3">


                            {/* Total Customers */}

                            <CustomerMetric
                                title="Total Customers"
                                value="1,286"
                                icon={<UserOutlined />}
                                iconClass="bg-green-100 text-green-600"
                            />


                            {/* Active Customers */}

                            <CustomerMetric
                                title="Active Customers"
                                value="1,128"
                                icon={<RiseOutlined />}
                                iconClass="bg-blue-100 text-blue-600"
                            />


                            {/* Inactive Customers */}

                            <CustomerMetric
                                title="Inactive Customers"
                                value="158"
                                icon={<FallOutlined />}
                                iconClass="bg-red-100 text-red-500"
                            />

                        </div>

                    </div>

                </div>

            </section>

        </main>
    );
}


// =====================================================
// ANALYTICS CARD
// =====================================================

function AnalyticsCard({
    title,
    value,
    change,
    icon,
    iconClass,
}) {
    return (
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">

            <div className="flex items-start justify-between">

                <div>

                    <p className="text-xs font-bold text-neutral-500">
                        {title}
                    </p>

                    <p className="mt-2 text-2xl font-black tracking-tight text-neutral-950">
                        {value}
                    </p>

                </div>


                <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl text-lg ${iconClass}`}
                >
                    {icon}
                </div>

            </div>


            <div className="mt-4 flex items-center gap-2">

                <span className="inline-flex items-center gap-1 text-xs font-black text-green-600">

                    <ArrowUpOutlined />

                    {change}

                </span>

                <span className="text-xs font-medium text-neutral-400">
                    vs previous period
                </span>

            </div>

        </div>
    );
}


// =====================================================
// CUSTOMER METRIC
// =====================================================

function CustomerMetric({
    title,
    value,
    icon,
    iconClass,
}) {
    return (
        <div className="flex items-center gap-3 rounded-xl border border-neutral-200 p-3">

            <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${iconClass}`}
            >
                {icon}
            </div>

            <div>

                <p className="text-[11px] font-semibold text-neutral-500">
                    {title}
                </p>

                <p className="mt-0.5 text-lg font-black text-neutral-950">
                    {value}
                </p>

            </div>

        </div>
    );
}