"use client";

import { SearchOutlined, CloseOutlined } from "@ant-design/icons";

export default function AdminSearch({
    value,
    onChange,
    placeholder = "Search...",
}) {
    return (
        <div className="relative w-full sm:max-w-sm">
            <SearchOutlined className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />

            <input
                type="text"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className="h-11 w-full rounded-xl border border-neutral-200 bg-neutral-50 pl-11 pr-10 text-sm font-medium text-neutral-950 outline-none transition-all placeholder:text-neutral-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
            />

            {value && (
                <button
                    type="button"
                    onClick={() => onChange("")}
                    className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-200 hover:text-neutral-950"
                    aria-label="Clear search"
                >
                    <CloseOutlined className="text-xs" />
                </button>
            )}
        </div>
    );
}