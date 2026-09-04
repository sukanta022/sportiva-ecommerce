"use client";

import {
    DeleteOutlined,
    EditOutlined,
    PlusOutlined,
} from "@ant-design/icons";

export default function HeroManager({
    heroes,
    onAdd,
    onEdit,
    onDelete,
    onToggle,
}) {
    return (
        <div>
            <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-bold text-neutral-900">
                        Hero Banners
                    </p>

                    <p className="mt-1 text-xs text-neutral-500">
                        Manage the banners displayed on your homepage.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onAdd}
                    className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-green-500 px-4 text-xs font-black text-neutral-950 transition-all hover:bg-green-400"
                >
                    <PlusOutlined />
                    <span className="hidden sm:inline">
                        Add Banner
                    </span>
                    <span className="sm:hidden">
                        Add
                    </span>
                </button>
            </div>

            <div className="space-y-3">
                {heroes.map((hero) => (
                    <div
                        key={hero.id}
                        className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50"
                    >
                        <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                            {/* Image */}
                            <div className="h-28 w-full shrink-0 overflow-hidden rounded-lg bg-neutral-200 sm:h-20 sm:w-32">
                                <img
                                    src={hero.image}
                                    alt={hero.title}
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                    <p className="truncate text-sm font-black text-neutral-900">
                                        {hero.title}
                                    </p>

                                    <span
                                        className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-bold ${hero.active
                                                ? "bg-green-100 text-green-700"
                                                : "bg-neutral-200 text-neutral-500"
                                            }`}
                                    >
                                        {hero.active
                                            ? "Active"
                                            : "Inactive"}
                                    </span>
                                </div>

                                <p className="mt-1 line-clamp-2 text-xs text-neutral-500">
                                    {hero.subtitle}
                                </p>

                                <div className="mt-2 flex items-center gap-2">
                                    <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold text-neutral-600 shadow-sm">
                                        {hero.buttonText}
                                    </span>

                                    <span className="truncate text-[10px] font-medium text-neutral-400">
                                        {hero.buttonLink}
                                    </span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex shrink-0 items-center justify-end gap-1">
                                <button
                                    type="button"
                                    onClick={() =>
                                        onToggle(hero.id)
                                    }
                                    className={`relative h-6 w-11 cursor-pointer rounded-full p-1 transition-colors ${hero.active
                                            ? "bg-green-500"
                                            : "bg-neutral-300"
                                        }`}
                                    aria-label={
                                        hero.active
                                            ? "Disable banner"
                                            : "Enable banner"
                                    }
                                >
                                    <span
                                        className={`block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${hero.active
                                                ? "translate-x-5"
                                                : "translate-x-0"
                                            }`}
                                    />
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        onEdit(hero)
                                    }
                                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-white hover:text-neutral-900"
                                    aria-label="Edit banner"
                                >
                                    <EditOutlined />
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        onDelete(hero.id)
                                    }
                                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-500"
                                    aria-label="Delete banner"
                                >
                                    <DeleteOutlined />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {heroes.length === 0 && (
                    <div className="rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-5 py-10 text-center">
                        <p className="text-sm font-bold text-neutral-700">
                            No hero banners
                        </p>

                        <p className="mt-1 text-xs text-neutral-500">
                            Add a banner to display it on your homepage.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}