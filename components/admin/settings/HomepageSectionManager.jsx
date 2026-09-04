"use client";

import {
    HolderOutlined,
    EyeOutlined,
    EyeInvisibleOutlined,
    EditOutlined,
    ArrowUpOutlined,
    ArrowDownOutlined,
} from "@ant-design/icons";

export default function HomepageSectionManager({
    sections,
    onToggle,
    onEdit,
    onMoveUp,
    onMoveDown,
}) {
    return (
        <div className="space-y-3">
            {sections.map((section, index) => {
                const isFirst = index === 0;
                const isLast =
                    index === sections.length - 1;

                return (
                    <div
                        key={section.id}
                        className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50"
                    >
                        <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">

                            {/* ========================= */}
                            {/* DRAG / ORDER INDICATOR */}
                            {/* ========================= */}

                            <div className="flex shrink-0 items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-black text-neutral-500 shadow-sm">
                                    {index + 1}
                                </div>

                                <HolderOutlined className="hidden cursor-grab text-neutral-400 sm:block" />
                            </div>

                            {/* ========================= */}
                            {/* SECTION INFO */}
                            {/* ========================= */}

                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <p className="text-sm font-black text-neutral-900">
                                        {section.name}
                                    </p>

                                    <span
                                        className={`rounded-md px-2 py-1 text-[10px] font-bold ${section.enabled
                                                ? "bg-green-100 text-green-700"
                                                : "bg-neutral-200 text-neutral-500"
                                            }`}
                                    >
                                        {section.enabled
                                            ? "Active"
                                            : "Inactive"}
                                    </span>
                                </div>

                                <p className="mt-1 line-clamp-2 text-xs text-neutral-500">
                                    {section.description}
                                </p>
                            </div>

                            {/* ========================= */}
                            {/* ACTIONS */}
                            {/* ========================= */}

                            <div className="flex shrink-0 items-center justify-end gap-1">

                                {/* Enable / Disable */}

                                <button
                                    type="button"
                                    onClick={() =>
                                        onToggle(section.id)
                                    }
                                    className={`relative h-6 w-11 cursor-pointer rounded-full p-1 transition-colors ${section.enabled
                                            ? "bg-green-500"
                                            : "bg-neutral-300"
                                        }`}
                                    aria-label={
                                        section.enabled
                                            ? "Disable section"
                                            : "Enable section"
                                    }
                                >
                                    <span
                                        className={`block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${section.enabled
                                                ? "translate-x-5"
                                                : "translate-x-0"
                                            }`}
                                    />
                                </button>

                                {/* Edit */}

                                <button
                                    type="button"
                                    onClick={() =>
                                        onEdit(section)
                                    }
                                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-white hover:text-neutral-900"
                                    aria-label="Edit section"
                                >
                                    <EditOutlined />
                                </button>

                                {/* Move Up */}

                                <button
                                    type="button"
                                    disabled={isFirst}
                                    onClick={() =>
                                        onMoveUp(section.id)
                                    }
                                    className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-white hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-30"
                                    aria-label="Move section up"
                                >
                                    <ArrowUpOutlined />
                                </button>

                                {/* Move Down */}

                                <button
                                    type="button"
                                    disabled={isLast}
                                    onClick={() =>
                                        onMoveDown(section.id)
                                    }
                                    className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-white hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-30"
                                    aria-label="Move section down"
                                >
                                    <ArrowDownOutlined />
                                </button>

                            </div>
                        </div>
                    </div>
                );
            })}

            {/* ========================= */}
            {/* EMPTY STATE */}
            {/* ========================= */}

            {sections.length === 0 && (
                <div className="rounded-xl border border-dashed border-neutral-300 bg-neutral-50 px-5 py-10 text-center">
                    <p className="text-sm font-bold text-neutral-700">
                        No homepage sections
                    </p>

                    <p className="mt-1 text-xs text-neutral-500">
                        Add or configure sections for your
                        homepage.
                    </p>
                </div>
            )}
        </div>
    );
}