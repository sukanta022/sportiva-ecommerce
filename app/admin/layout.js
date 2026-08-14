"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
    AppstoreOutlined,
    ShoppingOutlined,
    UserOutlined,
    BarChartOutlined,
    SettingOutlined,
    LogoutOutlined,
    MenuOutlined,
    CloseOutlined,
} from "@ant-design/icons";

const navigation = [
    {
        name: "Dashboard",
        href: "/admin",
        icon: AppstoreOutlined,
    },
    {
        name: "Products",
        href: "/admin/products",
        icon: ShoppingOutlined,
    },
    {
        name: "Orders",
        href: "/admin/orders",
        icon: ShoppingOutlined,
    },
    {
        name: "Customers",
        href: "/admin/customers",
        icon: UserOutlined,
    },
    {
        name: "Analytics",
        href: "/admin/analytics",
        icon: BarChartOutlined,
    },
];

export default function AdminLayout({ children }) {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
    };

    return (
        <div className="min-h-screen bg-neutral-100">

            {/* Mobile Header */}
            <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-5 lg:hidden">

                <Link
                    href="/admin"
                    className="cursor-pointer text-xl font-black tracking-tight text-neutral-950"
                >
                    SPORTIVA
                </Link>

                <button
                    type="button"
                    onClick={() =>
                        setMobileMenuOpen((current) => !current)
                    }
                    aria-label="Toggle admin menu"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-neutral-700 transition-colors hover:bg-neutral-100"
                >
                    {mobileMenuOpen ? (
                        <CloseOutlined />
                    ) : (
                        <MenuOutlined />
                    )}
                </button>

            </header>

            {/* Mobile Overlay */}
            {mobileMenuOpen && (
                <button
                    type="button"
                    aria-label="Close admin menu"
                    onClick={closeMobileMenu}
                    className="fixed inset-0 z-40 cursor-default bg-black/30 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col border-r border-neutral-200 bg-white transition-transform duration-300 lg:translate-x-0 ${mobileMenuOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                    }`}
            >

                {/* Logo */}
                <div className="flex h-20 items-center border-b border-neutral-100 px-7">

                    <Link
                        href="/admin"
                        onClick={closeMobileMenu}
                        className="cursor-pointer"
                    >
                        <p className="text-xl font-black tracking-tight text-neutral-950">
                            SPORTIVA
                        </p>

                        <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-green-600">
                            Admin Panel
                        </p>
                    </Link>

                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto px-4 py-6">

                    <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                        Management
                    </p>

                    <div className="space-y-1">

                        {navigation.map((item) => {
                            const Icon = item.icon;

                            const isActive =
                                pathname === item.href;

                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={closeMobileMenu}
                                    className={`group flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 ${isActive
                                            ? "!bg-green-500 !text-neutral-950 shadow-md shadow-green-500/20"
                                            : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
                                        }`}
                                >
                                    <Icon
                                        className={`text-base transition-transform duration-200 ${isActive
                                                ? "text-neutral-950"
                                                : "text-neutral-500 group-hover:text-neutral-950"
                                            }`}
                                    />

                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}

                    </div>

                    <div className="my-6 border-t border-neutral-100" />

                    {/* Settings */}
                    <Link
                        href="/admin/settings"
                        onClick={closeMobileMenu}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 ${pathname === "/admin/settings"
                                ? "!bg-green-500 !text-neutral-950 shadow-md shadow-green-500/20"
                                : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
                            }`}
                    >
                        <SettingOutlined />

                        <span>Settings</span>
                    </Link>

                </nav>

                {/* Bottom */}
                <div className="border-t border-neutral-100 p-4">

                    <Link
                        href="/"
                        onClick={closeMobileMenu}
                        className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-neutral-500 transition-all duration-200 hover:bg-red-50 hover:text-red-500"
                    >
                        <LogoutOutlined />

                        <span>Back to Store</span>
                    </Link>

                </div>

            </aside>

            {/* Main Content */}
            <div className="min-h-screen lg:pl-72">
                {children}
            </div>

        </div>
    );
}