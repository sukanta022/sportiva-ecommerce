"use client";

import AdminSearch from "./AdminSearch";
import AdminFilter from "./AdminFilter";

export default function AdminToolbar({ search, filter, totalItems, totalLabel = "items",}) 
{
    return (
        <div className="mb-5 flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">

            <div className="flex w-full flex-col gap-3 sm:flex-row">

                {search && (
                    <AdminSearch
                        value={search.value}
                        onChange={search.onChange}
                        placeholder={search.placeholder}
                    />
                )}

                {filter && (
                    <AdminFilter
                        value={filter.value}
                        onChange={filter.onChange}
                        options={filter.options}
                        placeholder={filter.placeholder}
                    />
                )}

            </div>

            <div className="shrink-0 text-sm font-semibold text-neutral-500">
                <span className="font-black text-neutral-950">
                    {totalItems}
                </span>{" "}
                {totalLabel}
            </div>

        </div>
    );
}