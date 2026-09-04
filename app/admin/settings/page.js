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
import HeroModal from "@/components/admin/settings/HeroModal";
import HomepageSectionModal from "@/components/admin/settings/HomepageSectionModal";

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
        icon: "💪",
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
        image:
            "https://images.unsplash.com/photo-1461896836934-ffe607ba8211",
        active: true,
    },
    {
        id: 2,
        title: "Built for Performance.",
        subtitle:
            "Discover products designed to help you perform at your best.",
        buttonText: "Explore Collection",
        buttonLink: "/products",
        image:
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
        active: true,
    },
];

const initialHomepageSections = [
    {
        id: 1,
        name: "Hero Banner",
        description: "Main promotional banner displayed at the top of the homepage.",
        enabled: true,
    },
    {
        id: 2,
        name: "Category Showcase",
        description: "Display your main product categories.",
        enabled: true,
    },
    {
        id: 3,
        name: "Featured Products",
        description: "Show handpicked products for your customers.",
        enabled: true,
    },
    {
        id: 4,
        name: "Promotional Banner",
        description: "Highlight special offers and campaigns.",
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
        description: "Showcase the latest products in your store.",
        enabled: false,
    },
    {
        id: 7,
        name: "Newsletter",
        description: "Allow customers to subscribe for updates.",
        enabled: true,
    },
];

export default function SettingsPage() {
    const [settings, setSettings] =
        useState(initialSettings);

    const [categories, setCategories] =
        useState(initialCategories);

    const [heroes, setHeroes] =
        useState(initialHeroes);

    const [homepageSections, setHomepageSections] =
        useState(initialHomepageSections);

    const [saved, setSaved] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Hero modal
    const [heroModalOpen, setHeroModalOpen] =
        useState(false);

    const [editingHero, setEditingHero] =
        useState(null);

    // Homepage section modal
    const [sectionModalOpen, setSectionModalOpen] =
        useState(false);

    const [editingSection, setEditingSection] =
        useState(null);

    // --------------------------------------------------
    // BUSINESS SETTINGS
    // --------------------------------------------------

    const updateBusiness = (field, value) => {
        setSettings((current) => ({
            ...current,
            business: {
                ...current.business,
                [field]: value,
            },
        }));

        setSaved(false);
    };

    // --------------------------------------------------
    // STORE SETTINGS
    // --------------------------------------------------

    const updateStore = (field, value) => {
        setSettings((current) => ({
            ...current,
            store: {
                ...current.store,
                [field]: value,
            },
        }));

        setSaved(false);
    };

    // --------------------------------------------------
    // GENERIC SETTINGS TOGGLE
    // --------------------------------------------------

    const toggleSetting = (group, field) => {
        setSettings((current) => ({
            ...current,
            [group]: {
                ...current[group],
                [field]: !current[group][field],
            },
        }));

        setSaved(false);
    };

    // --------------------------------------------------
    // CATEGORY
    // --------------------------------------------------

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

    // --------------------------------------------------
    // HERO
    // --------------------------------------------------

    const openAddHero = () => {
        setEditingHero(null);
        setHeroModalOpen(true);
    };

    const openEditHero = (hero) => {
        setEditingHero(hero);
        setHeroModalOpen(true);
    };

    const closeHeroModal = () => {
        setHeroModalOpen(false);
        setEditingHero(null);
    };

    const saveHero = (heroData) => {
        if (editingHero) {
            setHeroes((current) =>
                current.map((hero) =>
                    hero.id === editingHero.id
                        ? {
                            ...hero,
                            ...heroData,
                        }
                        : hero
                )
            );
        } else {
            setHeroes((current) => [
                ...current,
                {
                    ...heroData,
                    id: Date.now(),
                },
            ]);
        }

        setSaved(false);
        closeHeroModal();
    };

    const deleteHero = (id) => {
        setHeroes((current) =>
            current.filter(
                (hero) => hero.id !== id
            )
        );

        setSaved(false);
    };

    const toggleHero = (id) => {
        setHeroes((current) =>
            current.map((hero) =>
                hero.id === id
                    ? {
                        ...hero,
                        active: !hero.active,
                    }
                    : hero
            )
        );

        setSaved(false);
    };

    // --------------------------------------------------
    // HOMEPAGE SECTION
    // --------------------------------------------------

    const openEditSection = (section) => {
        setEditingSection(section);
        setSectionModalOpen(true);
    };

    const closeSectionModal = () => {
        setSectionModalOpen(false);
        setEditingSection(null);
    };

    const saveSection = (sectionData) => {
        setHomepageSections((current) =>
            current.map((section) =>
                section.id === editingSection.id
                    ? {
                        ...section,
                        ...sectionData,
                    }
                    : section
            )
        );

        setSaved(false);
        closeSectionModal();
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

    // --------------------------------------------------
    // MOVE SECTION UP
    // --------------------------------------------------

    const moveSectionUp = (id) => {
        setHomepageSections((current) => {
            const index = current.findIndex(
                (section) => section.id === id
            );

            if (index <= 0) {
                return current;
            }

            const updated = [...current];

            [updated[index - 1], updated[index]] = [
                updated[index],
                updated[index - 1],
            ];

            return updated;
        });

        setSaved(false);
    };

    // --------------------------------------------------
    // MOVE SECTION DOWN
    // --------------------------------------------------

    const moveSectionDown = (id) => {
        setHomepageSections((current) => {
            const index = current.findIndex(
                (section) => section.id === id
            );

            if (
                index === -1 ||
                index >= current.length - 1
            ) {
                return current;
            }

            const updated = [...current];

            [updated[index], updated[index + 1]] = [
                updated[index + 1],
                updated[index],
            ];

            return updated;
        });

        setSaved(false);
    };

    // --------------------------------------------------
    // SAVE SETTINGS
    // --------------------------------------------------

    const handleSave = () => {
        setIsSaving(true);

        setTimeout(() => {
            setIsSaving(false);
            setSaved(true);

            setTimeout(() => {
                setSaved(false);
            }, 3000);
        }, 700);
    };

    return (
        <div className="min-h-screen bg-neutral-50">

            {/* ========================================= */}
            {/* HEADER */}
            {/* ========================================= */}

            <div className="border-b border-neutral-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-neutral-400">
                                <span>Admin</span>
                                <span>/</span>
                                <span className="text-neutral-700">
                                    Settings
                                </span>
                            </div>

                            <h1 className="text-2xl font-black tracking-tight text-neutral-950">
                                Settings
                            </h1>

                            <p className="mt-1 text-sm text-neutral-500">
                                Manage your store configuration and
                                homepage content.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleSave}
                            disabled={isSaving}
                            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-500 px-5 text-sm font-black text-neutral-950 transition-all hover:bg-green-400 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <SaveOutlined />

                            {isSaving
                                ? "Saving..."
                                : saved
                                    ? "Saved"
                                    : "Save Changes"}
                        </button>

                    </div>
                </div>
            </div>

            {/* ========================================= */}
            {/* CONTENT */}
            {/* ========================================= */}

            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

                <div className="grid gap-6 lg:grid-cols-[240px_1fr]">

                    {/* ================================= */}
                    {/* SETTINGS SIDEBAR */}
                    {/* ================================= */}

                    <aside className="hidden lg:block">
                        <div className="sticky top-6 rounded-2xl border border-neutral-200 bg-white p-2 shadow-sm">

                            <a
                                href="#business"
                                className="flex items-center gap-3 rounded-xl bg-neutral-100 px-3 py-3 text-sm font-bold text-neutral-950"
                            >
                                <ShopOutlined />
                                Business
                            </a>

                            <a
                                href="#categories"
                                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-neutral-950"
                            >
                                <AppstoreOutlined />
                                Categories
                            </a>

                            <a
                                href="#homepage"
                                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-neutral-950"
                            >
                                <HomeOutlined />
                                Homepage
                            </a>

                            <a
                                href="#store"
                                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-neutral-950"
                            >
                                <ShopOutlined />
                                Store
                            </a>

                            <a
                                href="#notifications"
                                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-neutral-950"
                            >
                                <BellOutlined />
                                Notifications
                            </a>

                            <a
                                href="#security"
                                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-neutral-950"
                            >
                                <SafetyOutlined />
                                Security
                            </a>

                            <a
                                href="#danger"
                                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-neutral-500 transition-colors hover:bg-neutral-50 hover:text-neutral-950"
                            >
                                <WarningOutlined />
                                Danger Zone
                            </a>

                        </div>
                    </aside>

                    {/* ================================= */}
                    {/* MAIN SETTINGS */}
                    {/* ================================= */}

                    <main className="space-y-6">

                        {/* ================================= */}
                        {/* BUSINESS */}
                        {/* ================================= */}

                        <section
                            id="business"
                            className="scroll-mt-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6"
                        >
                            <div className="mb-6">
                                <h2 className="text-base font-black text-neutral-950">
                                    Business Information
                                </h2>

                                <p className="mt-1 text-xs text-neutral-500">
                                    Basic information about your store.
                                </p>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">

                                <div>
                                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                                        Store Name
                                    </label>

                                    <input
                                        value={
                                            settings.business.name
                                        }
                                        onChange={(event) =>
                                            updateBusiness(
                                                "name",
                                                event.target.value
                                            )
                                        }
                                        className="h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-sm font-medium outline-none transition-all focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                                        Store Email
                                    </label>

                                    <input
                                        value={
                                            settings.business.email
                                        }
                                        onChange={(event) =>
                                            updateBusiness(
                                                "email",
                                                event.target.value
                                            )
                                        }
                                        className="h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-sm font-medium outline-none transition-all focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                                        Phone
                                    </label>

                                    <input
                                        value={
                                            settings.business.phone
                                        }
                                        onChange={(event) =>
                                            updateBusiness(
                                                "phone",
                                                event.target.value
                                            )
                                        }
                                        className="h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-sm font-medium outline-none transition-all focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                                        Address
                                    </label>

                                    <input
                                        value={
                                            settings.business.address
                                        }
                                        onChange={(event) =>
                                            updateBusiness(
                                                "address",
                                                event.target.value
                                            )
                                        }
                                        className="h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-sm font-medium outline-none transition-all focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
                                    />
                                </div>

                            </div>
                        </section>

                        {/* ================================= */}
                        {/* CATEGORIES */}
                        {/* ================================= */}

                        <section
                            id="categories"
                            className="scroll-mt-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6"
                        >
                            <CategoryManager
                                categories={categories}
                                onDelete={deleteCategory}
                                onToggle={toggleCategory}
                            />
                        </section>

                        {/* ================================= */}
                        {/* HOMEPAGE */}
                        {/* ================================= */}

                        <section
                            id="homepage"
                            className="scroll-mt-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6"
                        >

                            <div className="mb-8">
                                <h2 className="text-base font-black text-neutral-950">
                                    Homepage
                                </h2>

                                <p className="mt-1 text-xs text-neutral-500">
                                    Control the content and layout of
                                    your storefront homepage.
                                </p>
                            </div>

                            {/* HERO BANNERS */}

                            <div className="mb-10">
                                <HeroManager
                                    heroes={heroes}
                                    onAdd={openAddHero}
                                    onEdit={openEditHero}
                                    onDelete={deleteHero}
                                    onToggle={toggleHero}
                                />
                            </div>

                            <div className="mb-8 border-t border-neutral-100" />

                            {/* HOMEPAGE SECTIONS */}

                            <div>
                                <div className="mb-5">
                                    <p className="text-sm font-bold text-neutral-900">
                                        Homepage Sections
                                    </p>

                                    <p className="mt-1 text-xs text-neutral-500">
                                        Enable, disable, edit and
                                        reorder sections displayed
                                        on the homepage.
                                    </p>
                                </div>

                                <HomepageSectionManager
                                    sections={
                                        homepageSections
                                    }
                                    onToggle={
                                        toggleHomepageSection
                                    }
                                    onEdit={
                                        openEditSection
                                    }
                                    onMoveUp={
                                        moveSectionUp
                                    }
                                    onMoveDown={
                                        moveSectionDown
                                    }
                                />
                            </div>

                        </section>

                        {/* ================================= */}
                        {/* STORE */}
                        {/* ================================= */}

                        <section
                            id="store"
                            className="scroll-mt-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6"
                        >
                            <div className="mb-6">
                                <h2 className="text-base font-black text-neutral-950">
                                    Store Preferences
                                </h2>

                                <p className="mt-1 text-xs text-neutral-500">
                                    Configure your store's general
                                    preferences.
                                </p>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-3">

                                <div>
                                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                                        Currency
                                    </label>

                                    <select
                                        value={
                                            settings.store.currency
                                        }
                                        onChange={(event) =>
                                            updateStore(
                                                "currency",
                                                event.target.value
                                            )
                                        }
                                        className="h-11 w-full cursor-pointer rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-sm font-semibold outline-none focus:border-green-500 focus:bg-white"
                                    >
                                        <option value="USD">
                                            USD ($)
                                        </option>

                                        <option value="BDT">
                                            BDT (৳)
                                        </option>

                                        <option value="EUR">
                                            EUR (€)
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                                        Timezone
                                    </label>

                                    <select
                                        value={
                                            settings.store.timezone
                                        }
                                        onChange={(event) =>
                                            updateStore(
                                                "timezone",
                                                event.target.value
                                            )
                                        }
                                        className="h-11 w-full cursor-pointer rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-sm font-semibold outline-none focus:border-green-500 focus:bg-white"
                                    >
                                        <option value="Asia/Dhaka">
                                            Asia/Dhaka
                                        </option>

                                        <option value="UTC">
                                            UTC
                                        </option>

                                        <option value="America/New_York">
                                            America/New York
                                        </option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                                        Items Per Page
                                    </label>

                                    <select
                                        value={
                                            settings.store.itemsPerPage
                                        }
                                        onChange={(event) =>
                                            updateStore(
                                                "itemsPerPage",
                                                Number(
                                                    event.target.value
                                                )
                                            )
                                        }
                                        className="h-11 w-full cursor-pointer rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-sm font-semibold outline-none focus:border-green-500 focus:bg-white"
                                    >
                                        <option value={8}>
                                            8
                                        </option>

                                        <option value={12}>
                                            12
                                        </option>

                                        <option value={16}>
                                            16
                                        </option>

                                        <option value={24}>
                                            24
                                        </option>
                                    </select>
                                </div>

                            </div>
                        </section>

                        {/* ================================= */}
                        {/* NOTIFICATIONS */}
                        {/* ================================= */}

                        <section
                            id="notifications"
                            className="scroll-mt-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6"
                        >
                            <div className="mb-6">
                                <h2 className="text-base font-black text-neutral-950">
                                    Notifications
                                </h2>

                                <p className="mt-1 text-xs text-neutral-500">
                                    Choose which store events should
                                    trigger notifications.
                                </p>
                            </div>

                            <div className="space-y-3">

                                <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-4">

                                    <div>
                                        <p className="text-sm font-bold text-neutral-900">
                                            New Order
                                        </p>

                                        <p className="mt-1 text-xs text-neutral-500">
                                            Notify when a new order is
                                            placed.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            toggleSetting(
                                                "notifications",
                                                "newOrder"
                                            )
                                        }
                                        className={`relative h-6 w-11 cursor-pointer rounded-full p-1 transition-colors ${settings.notifications
                                                .newOrder
                                                ? "bg-green-500"
                                                : "bg-neutral-300"
                                            }`}
                                    >
                                        <span
                                            className={`block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${settings
                                                    .notifications
                                                    .newOrder
                                                    ? "translate-x-5"
                                                    : "translate-x-0"
                                                }`}
                                        />
                                    </button>

                                </div>

                                <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-4">

                                    <div>
                                        <p className="text-sm font-bold text-neutral-900">
                                            Low Stock
                                        </p>

                                        <p className="mt-1 text-xs text-neutral-500">
                                            Notify when products are
                                            running low.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            toggleSetting(
                                                "notifications",
                                                "lowStock"
                                            )
                                        }
                                        className={`relative h-6 w-11 cursor-pointer rounded-full p-1 transition-colors ${settings.notifications
                                                .lowStock
                                                ? "bg-green-500"
                                                : "bg-neutral-300"
                                            }`}
                                    >
                                        <span
                                            className={`block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${settings
                                                    .notifications
                                                    .lowStock
                                                    ? "translate-x-5"
                                                    : "translate-x-0"
                                                }`}
                                        />
                                    </button>

                                </div>

                            </div>
                        </section>

                        {/* ================================= */}
                        {/* SECURITY */}
                        {/* ================================= */}

                        <section
                            id="security"
                            className="scroll-mt-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6"
                        >
                            <div className="mb-6 flex items-start gap-3">

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700">
                                    <LockOutlined />
                                </div>

                                <div>
                                    <h2 className="text-base font-black text-neutral-950">
                                        Security
                                    </h2>

                                    <p className="mt-1 text-xs text-neutral-500">
                                        Manage administrator security
                                        preferences.
                                    </p>
                                </div>

                            </div>

                            <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-4">

                                <div>
                                    <p className="text-sm font-bold text-neutral-900">
                                        Two-Factor Authentication
                                    </p>

                                    <p className="mt-1 text-xs text-neutral-500">
                                        Add an extra layer of protection
                                        to administrator accounts.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        toggleSetting(
                                            "security",
                                            "twoFactor"
                                        )
                                    }
                                    className={`relative h-6 w-11 cursor-pointer rounded-full p-1 transition-colors ${settings.security
                                            .twoFactor
                                            ? "bg-green-500"
                                            : "bg-neutral-300"
                                        }`}
                                >
                                    <span
                                        className={`block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${settings.security
                                                .twoFactor
                                                ? "translate-x-5"
                                                : "translate-x-0"
                                            }`}
                                    />
                                </button>

                            </div>
                        </section>

                        {/* ================================= */}
                        {/* DANGER ZONE */}
                        {/* ================================= */}

                        <section
                            id="danger"
                            className="scroll-mt-6 rounded-2xl border border-red-200 bg-white p-5 shadow-sm sm:p-6"
                        >
                            <div className="flex items-start gap-4">

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
                                    <WarningOutlined />
                                </div>

                                <div>
                                    <h2 className="text-base font-black text-neutral-950">
                                        Danger Zone
                                    </h2>

                                    <p className="mt-1 text-xs text-neutral-500">
                                        These actions can permanently
                                        affect your store.
                                    </p>
                                </div>

                            </div>

                            <div className="mt-5 flex flex-col gap-4 rounded-xl border border-red-100 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">

                                <div>
                                    <p className="text-sm font-bold text-neutral-900">
                                        Reset Store Settings
                                    </p>

                                    <p className="mt-1 text-xs text-neutral-500">
                                        Restore settings to their
                                        default values.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className="h-10 shrink-0 cursor-pointer rounded-xl border border-red-200 bg-white px-4 text-xs font-black text-red-500 transition-colors hover:bg-red-500 hover:text-white"
                                >
                                    Reset Settings
                                </button>

                            </div>
                        </section>

                    </main>
                </div>
            </div>

            {/* ========================================= */}
            {/* HERO MODAL */}
            {/* ========================================= */}

            <HeroModal
                open={heroModalOpen}
                hero={editingHero}
                onCancel={closeHeroModal}
                onSave={saveHero}
            />

            {/* ========================================= */}
            {/* HOMEPAGE SECTION MODAL */}
            {/* ========================================= */}

            <HomepageSectionModal
                open={sectionModalOpen}
                section={editingSection}
                onCancel={closeSectionModal}
                onSave={saveSection}
            />

        </div>
    );
}