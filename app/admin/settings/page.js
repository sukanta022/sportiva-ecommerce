"use client";

import {
    ShopOutlined,
    AppstoreOutlined,
    HomeOutlined,
    BellOutlined,
    SafetyOutlined,
    SaveOutlined,
    LockOutlined,
    WarningOutlined,
} from "@ant-design/icons";

import { useState } from "react";

import CategoryManager from "@/components/admin/settings/CategoryManager";
import HeroManager from "@/components/admin/settings/HeroManager";
import HomepageSectionManager from "@/components/admin/settings/HomepageSectionManager";

const initialSettings = {
    business: {
        name: "Sportiva",
        email: "support@sportiva.com",
        phone: "+880 1700-000000",
        address: "Dhaka, Bangladesh",
        logo: "",
    },

    store: {
        currency: "USD",
        timezone: "Asia/Dhaka",
        itemsPerPage: 12,
    },

    notifications: {
        newOrder: true,
        lowStock: true,
    },

    security: {
        twoFactor: false,
    },
};

const initialCategories = [
    {
        id: 1,
        name: "Football",
        slug: "football",
        icon: "⚽",
        active: true,
    },
    {
        id: 2,
        name: "Cricket",
        slug: "cricket",
        icon: "🏏",
        active: true,
    },
    {
        id: 3,
        name: "Basketball",
        slug: "basketball",
        icon: "🏀",
        active: true,
    },
    {
        id: 4,
        name: "Running",
        slug: "running",
        icon: "🏃",
        active: true,
    },
    {
        id: 5,
        name: "Tennis",
        slug: "tennis",
        icon: "🎾",
        active: true,
    },
    {
        id: 6,
        name: "Boxing",
        slug: "boxing",
        icon: "🥊",
        active: true,
    },
    {
        id: 7,
        name: "Fitness",
        slug: "fitness",
        icon: "🏋️",
        active: true,
    },
];

const initialHeroes = [
    {
        id: 1,
        title: "Gear Up. Play Better.",
        subtitle:
            "Premium equipment for every game and every athlete.",
        buttonText: "Shop Now",
        buttonLink: "/products",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211",
        active: true,
    },
    {
        id: 2,
        title: "Built for Performance.",
        subtitle:
            "Discover products designed to help you perform at your best.",
        buttonText: "Explore Collection",
        buttonLink: "/products",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
        active: true,
    },
];

const initialHomepageSections = [
    {
        id: 1,
        name: "Hero Banner",
        description: "Main promotional banner of the homepage.",
        enabled: true,
    },
    {
        id: 2,
        name: "Category Showcase",
        description: "Display your product categories.",
        enabled: true,
    },
    {
        id: 3,
        name: "Featured Products",
        description: "Show selected products on the homepage.",
        enabled: true,
    },
    {
        id: 4,
        name: "Promotional Banner",
        description: "Highlight campaigns and special offers.",
        enabled: true,
    },
    {
        id: 5,
        name: "Best Sellers",
        description: "Display your most popular products.",
        enabled: true,
    },
    {
        id: 6,
        name: "New Arrivals",
        description: "Show recently added products.",
        enabled: false,
    },
    {
        id: 7,
        name: "Newsletter",
        description: "Allow customers to subscribe for updates.",
        enabled: true,
    },
];

export default function AdminSettingsPage() {
    const [settings, setSettings] =
        useState(initialSettings);

    const [categories, setCategories] =
        useState(initialCategories);

    const [heroes, setHeroes] =
        useState(initialHeroes);

    const [homepageSections, setHomepageSections] =
        useState(initialHomepageSections);

    const [saved, setSaved] =
        useState(false);

    const [isSaving, setIsSaving] =
        useState(false);

    const updateBusiness = (event) => {
        const { name, value } = event.target;

        setSettings((current) => ({
            ...current,
            business: {
                ...current.business,
                [name]: value,
            },
        }));

        setSaved(false);
    };

    const updateStore = (event) => {
        const { name, value } = event.target;

        setSettings((current) => ({
            ...current,
            store: {
                ...current.store,
                [name]: value,
            },
        }));

        setSaved(false);
    };

    const toggleSetting = (group, name) => {
        setSettings((current) => ({
            ...current,
            [group]: {
                ...current[group],
                [name]: !current[group][name],
            },
        }));

        setSaved(false);
    };

    const toggleCategory = (id) => {
        setCategories((current) =>
            current.map((category) =>
                category.id === id
                    ? {
                        ...category,
                        active: !category.active,
                    }
                    : category
            )
        );

        setSaved(false);
    };

    const deleteCategory = (id) => {
        setCategories((current) =>
            current.filter(
                (category) => category.id !== id
            )
        );

        setSaved(false);
    };

    const toggleHomepageSection = (id) => {
        setHomepageSections((current) =>
            current.map((section) =>
                section.id === id
                    ? {
                        ...section,
                        enabled: !section.enabled,
                    }
                    : section
            )
        );

        setSaved(false);
    };

    const deleteHero = (id) => {
        setHeroes((current) =>
            current.filter((hero) => hero.id !== id)
        );

        setSaved(false);
    };

    const handleSave = async () => {
        setIsSaving(true);

        await new Promise((resolve) =>
            setTimeout(resolve, 700)
        );

        setIsSaving(false);
        setSaved(true);

        setTimeout(() => {
            setSaved(false);
        }, 3000);
    };

    return (
        <main className="min-h-screen bg-neutral-50">
            {/* Header */}
            <section className="border-b border-neutral-200 bg-white">
                <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-green-600">
                        Admin
                    </p>

                    <h1 className="mt-2 text-3xl font-black tracking-tight text-neutral-950">
                        Settings
                    </h1>

                    <p className="mt-1 text-sm text-neutral-500">
                        Configure your store, categories and
                        customer-facing experience.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-5xl px-5 py-7 sm:px-8">
                {saved && (
                    <div className="mb-5 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-500 text-xs font-black text-white">
                            ✓
                        </div>

                        <p className="text-sm font-bold text-green-700">
                            Settings saved successfully.
                        </p>
                    </div>
                )}

                {/* Business */}
                <SettingsSection
                    icon={<ShopOutlined />}
                    title="Business Information"
                    description="Manage the basic information of your store."
                >
                    <div className="grid gap-5 sm:grid-cols-2">
                        <SettingsInput
                            label="Store Name"
                            name="name"
                            value={settings.business.name}
                            onChange={updateBusiness}
                        />

                        <SettingsInput
                            label="Store Email"
                            name="email"
                            type="email"
                            value={settings.business.email}
                            onChange={updateBusiness}
                        />

                        <SettingsInput
                            label="Phone Number"
                            name="phone"
                            value={settings.business.phone}
                            onChange={updateBusiness}
                        />

                        <SettingsInput
                            label="Address"
                            name="address"
                            value={settings.business.address}
                            onChange={updateBusiness}
                        />
                    </div>
                </SettingsSection>

                {/* Categories */}
                <SettingsSection
                    icon={<AppstoreOutlined />}
                    title="Product Categories"
                    description="Manage the categories available in your store."
                >
                    <CategoryManager
                        categories={categories}
                        onAdd={() =>
                            alert("Category modal will be added next.")
                        }
                        onEdit={(category) =>
                            alert(
                                `Edit category: ${category.name}`
                            )
                        }
                        onDelete={deleteCategory}
                        onToggle={toggleCategory}
                    />
                </SettingsSection>

                {/* Homepage */}
                <SettingsSection
                    icon={<HomeOutlined />}
                    title="Homepage"
                    description="Control what customers see on your landing page."
                >
                    <div className="space-y-8">
                        <HeroManager
                            heroes={heroes}
                            onAdd={() =>
                                alert(
                                    "Hero creation modal will be added next."
                                )
                            }
                            onEdit={(hero) =>
                                alert(
                                    `Edit hero: ${hero.title}`
                                )
                            }
                            onDelete={deleteHero}
                        />

                        <div className="border-t border-neutral-100 pt-7">
                            <div className="mb-5">
                                <p className="text-sm font-bold text-neutral-900">
                                    Homepage Sections
                                </p>

                                <p className="mt-1 text-xs text-neutral-500">
                                    Enable or disable sections
                                    displayed on your homepage.
                                </p>
                            </div>

                            <HomepageSectionManager
                                sections={homepageSections}
                                onToggle={
                                    toggleHomepageSection
                                }
                            />
                        </div>
                    </div>
                </SettingsSection>

                {/* Store preferences */}
                <SettingsSection
                    icon={<ShopOutlined />}
                    title="Store Preferences"
                    description="Configure regional and display preferences."
                >
                    <div className="grid gap-5 sm:grid-cols-2">
                        <SettingsSelect
                            label="Currency"
                            name="currency"
                            value={settings.store.currency}
                            onChange={updateStore}
                            options={[
                                ["USD", "USD — US Dollar"],
                                ["BDT", "BDT — Bangladeshi Taka"],
                                ["EUR", "EUR — Euro"],
                                ["GBP", "GBP — British Pound"],
                            ]}
                        />

                        <SettingsSelect
                            label="Timezone"
                            name="timezone"
                            value={settings.store.timezone}
                            onChange={updateStore}
                            options={[
                                ["Asia/Dhaka", "Asia/Dhaka"],
                                ["Asia/Kolkata", "Asia/Kolkata"],
                                ["UTC", "UTC"],
                                [
                                    "America/New_York",
                                    "America/New_York",
                                ],
                            ]}
                        />

                        <SettingsSelect
                            label="Products Per Page"
                            name="itemsPerPage"
                            value={settings.store.itemsPerPage}
                            onChange={updateStore}
                            options={[
                                ["8", "8 Products"],
                                ["12", "12 Products"],
                                ["16", "16 Products"],
                                ["24", "24 Products"],
                            ]}
                        />
                    </div>
                </SettingsSection>

                {/* Notifications */}
                <SettingsSection
                    icon={<BellOutlined />}
                    title="Notifications"
                    description="Manage store notification preferences."
                >
                    <div className="divide-y divide-neutral-100">
                        <ToggleSetting
                            title="New Order Notifications"
                            description="Receive notifications whenever a new order is placed."
                            checked={
                                settings.notifications.newOrder
                            }
                            onChange={() =>
                                toggleSetting(
                                    "notifications",
                                    "newOrder"
                                )
                            }
                        />

                        <ToggleSetting
                            title="Low Stock Notifications"
                            description="Get notified when products reach low stock."
                            checked={
                                settings.notifications.lowStock
                            }
                            onChange={() =>
                                toggleSetting(
                                    "notifications",
                                    "lowStock"
                                )
                            }
                        />
                    </div>
                </SettingsSection>

                {/* Security */}
                <SettingsSection
                    icon={<SafetyOutlined />}
                    title="Security"
                    description="Manage your administrator account security."
                >
                    <div className="divide-y divide-neutral-100">
                        <div className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-start gap-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-600">
                                    <LockOutlined />
                                </div>

                                <div>
                                    <p className="text-sm font-bold text-neutral-900">
                                        Change Password
                                    </p>

                                    <p className="mt-1 text-xs text-neutral-500">
                                        Update your administrator
                                        password.
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="h-10 w-fit cursor-pointer rounded-xl border border-neutral-200 px-4 text-xs font-bold text-neutral-700 hover:bg-neutral-100"
                            >
                                Change Password
                            </button>
                        </div>

                        <ToggleSetting
                            title="Two-Factor Authentication"
                            description="Add an extra layer of security to your admin account."
                            checked={
                                settings.security.twoFactor
                            }
                            onChange={() =>
                                toggleSetting(
                                    "security",
                                    "twoFactor"
                                )
                            }
                        />
                    </div>
                </SettingsSection>

                {/* Danger */}
                <section className="mt-5 overflow-hidden rounded-2xl border border-red-200 bg-white shadow-sm">
                    <div className="border-b border-red-100 bg-red-50/50 px-5 py-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-500">
                                <WarningOutlined />
                            </div>

                            <div>
                                <h2 className="text-base font-black text-red-700">
                                    Danger Zone
                                </h2>

                                <p className="mt-1 text-xs text-red-500">
                                    These actions can permanently
                                    affect your store data.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm font-bold text-neutral-900">
                                Reset Store Data
                            </p>

                            <p className="mt-1 text-xs text-neutral-500">
                                Remove store data and restore the
                                default configuration.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="h-10 w-fit cursor-pointer rounded-xl border border-red-200 px-4 text-xs font-bold text-red-600 hover:bg-red-50"
                        >
                            Reset Data
                        </button>
                    </div>
                </section>

                {/* Save */}
                <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs font-medium text-neutral-500">
                        Configuration is currently stored for this
                        session.
                    </p>

                    <button
                        type="button"
                        onClick={handleSave}
                        disabled={isSaving}
                        className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-500 px-5 text-sm font-black text-neutral-950 transition-all hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <SaveOutlined />

                        {isSaving
                            ? "Saving..."
                            : "Save Changes"}
                    </button>
                </div>
            </section>
        </main>
    );
}

function SettingsSection({
    icon,
    title,
    description,
    children,
}) {
    return (
        <section className="mb-5 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
            <div className="border-b border-neutral-100 px-5 py-5 sm:px-6">
                <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600">
                        {icon}
                    </div>

                    <div>
                        <h2 className="text-base font-black text-neutral-950">
                            {title}
                        </h2>

                        <p className="mt-1 text-xs text-neutral-500">
                            {description}
                        </p>
                    </div>
                </div>
            </div>

            <div className="px-5 py-5 sm:px-6">
                {children}
            </div>
        </section>
    );
}

function SettingsInput({
    label,
    name,
    type = "text",
    value,
    onChange,
}) {
    return (
        <div>
            <label className="mb-2 block text-xs font-bold text-neutral-700">
                {label}
            </label>

            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                className="h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-medium text-neutral-950 outline-none focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
            />
        </div>
    );
}

function SettingsSelect({
    label,
    name,
    value,
    onChange,
    options,
}) {
    return (
        <div>
            <label className="mb-2 block text-xs font-bold text-neutral-700">
                {label}
            </label>

            <select
                name={name}
                value={value}
                onChange={onChange}
                className="h-11 w-full cursor-pointer rounded-xl border border-neutral-200 bg-neutral-50 px-3 text-sm font-semibold text-neutral-800 outline-none focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
            >
                {options.map(([value, label]) => (
                    <option key={value} value={value}>
                        {label}
                    </option>
                ))}
            </select>
        </div>
    );
}

function ToggleSetting({
    title,
    description,
    checked,
    onChange,
}) {
    return (
        <div className="flex items-center justify-between gap-5 py-4">
            <div>
                <p className="text-sm font-bold text-neutral-900">
                    {title}
                </p>

                <p className="mt-1 max-w-xl text-xs text-neutral-500">
                    {description}
                </p>
            </div>

            <button
                type="button"
                role="switch"
                aria-checked={checked}
                onClick={onChange}
                className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${checked
                        ? "bg-green-500"
                        : "bg-neutral-300"
                    }`}
            >
                <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${checked
                            ? "translate-x-6"
                            : "translate-x-1"
                        }`}
                />
            </button>
        </div>
    );
}