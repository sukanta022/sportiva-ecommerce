"use client";

import { FilterOutlined } from "@ant-design/icons";

export default function AdminFilter({
    value,
    onChange,
    options = [],
    placeholder = "Filter",
}) {
    return (
        <div className="relative w-full sm:w-48">
            <FilterOutlined className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />

            <select
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-neutral-200 bg-neutral-50 pl-10 pr-8 text-sm font-semibold text-neutral-700 outline-none transition-all focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
            >
                {options.length === 0 && (
                    <option value="">
                        {placeholder}
                    </option>
                )}

                {options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                    >
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}