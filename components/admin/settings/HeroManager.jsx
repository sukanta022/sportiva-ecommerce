"use client";

import {
    EditOutlined,
    DeleteOutlined,
    PlusOutlined,
} from "@ant-design/icons";

export default function HeroManager({
    heroes,
    onAdd,
    onEdit,
    onDelete,
}) {
    return (
        <div>
            <div className="mb-5 flex items-center justify-between">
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
                    className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-green-500 px-4 text-xs font-black text-neutral-950 transition-all hover:bg-green-400"
                >
                    <PlusOutlined />
                    Add Banner
                </button>
            </div>

            <div className="space-y-3">
                {heroes.map((hero) => (
                    <div
                        key={hero.id}
                        className="flex flex-col gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 sm:flex-row sm:items-center"
                    >
                        <div className="h-20 w-full shrink-0 overflow-hidden rounded-lg bg-neutral-200 sm:w-32">
                            <img
                                src={hero.image}
                                alt={hero.title}
                                className="h-full w-full object-cover"
                            />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-black text-neutral-900">
                                {hero.title}
                            </p>

                            <p className="mt-1 text-xs text-neutral-500">
                                {hero.subtitle}
                            </p>

                            <div className="mt-2 flex items-center gap-2">
                                <span className="rounded-md bg-green-100 px-2 py-1 text-[10px] font-bold text-green-700">
                                    {hero.buttonText}
                                </span>

                                {hero.active && (
                                    <span className="rounded-md bg-neutral-200 px-2 py-1 text-[10px] font-bold text-neutral-600">
                                        Active
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-1">
                            <button
                                type="button"
                                onClick={() => onEdit(hero)}
                                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-neutral-400 hover:bg-white hover:text-neutral-900"
                            >
                                <EditOutlined />
                            </button>

                            <button
                                type="button"
                                onClick={() => onDelete(hero.id)}
                                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-neutral-400 hover:bg-red-50 hover:text-red-500"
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