"use client";

import {
    EditOutlined,
    DeleteOutlined,
    PlusOutlined,
} from "@ant-design/icons";

export default function CategoryManager({
    categories,
    onAdd,
    onEdit,
    onDelete,
    onToggle,
}) {
    return (
        <div>
            <div className="mb-5 flex items-center justify-between">
                <div>
                    <p className="text-sm font-bold text-neutral-900">
                        Product Categories
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">
                        Create and manage categories for your store.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onAdd}
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-green-500 px-4 text-xs font-black text-neutral-950 transition-all hover:bg-green-400"
                >
                    <PlusOutlined />
                    Add Category
                </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((category) => (
                    <div
                        key={category.id}
                        className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4"
                    >
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                                {category.icon}
                            </div>

                            <div>
                                <p className="text-sm font-bold text-neutral-900">
                                    {category.name}
                                </p>

                                <p className="text-xs text-neutral-400">
                                    /{category.slug}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() => onToggle(category.id)}
                                className={`h-6 w-11 cursor-pointer rounded-full p-1 transition-colors ${category.active
                                        ? "bg-green-500"
                                        : "bg-neutral-300"
                                    }`}
                            >
                                <span
                                    className={`block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${category.active
                                            ? "translate-x-5"
                                            : "translate-x-0"
                                        }`}
                                />
                            </button>

                            <button
                                type="button"
                                onClick={() => onEdit(category)}
                                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-neutral-400 hover:bg-white hover:text-neutral-900"
                            >
                                <EditOutlined />
                            </button>

                            <button
                                type="button"
                                onClick={() => onDelete(category.id)}
                                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-neutral-400 hover:bg-red-50 hover:text-red-500"
                            >
                                <DeleteOutlined />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}