"use client";

import { CheckOutlined, CloseOutlined } from "@ant-design/icons";

const priceRanges = [
  {
    label: "All Prices",
    value: "all",
  },
  {
    label: "Under $50",
    value: "under-50",
  },
  {
    label: "$50 - $100",
    value: "50-100",
  },
  {
    label: "$100+",
    value: "100-plus",
  },
];

export default function ProductFilters({
  categories = [],
  selectedCategory,
  selectedPrice,
  onCategoryChange,
  onPriceChange,
}) {
  const clearFilters = () => {
    onCategoryChange("All");
    onPriceChange("all");
  };

  const hasActiveFilter =
    selectedCategory !== "All" || selectedPrice !== "all";

  return (
    <aside className="h-fit rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-600">
            Refine
          </p>

          <h2 className="mt-1 text-xl font-black text-neutral-950">
            Filters
          </h2>
        </div>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-neutral-400 transition-colors hover:text-neutral-950"
          >
            Clear all
          </button>
        )}

      </div>

      {/* Active filter indicator */}
      {hasActiveFilter && (
        <div className="mt-5 flex flex-wrap gap-2">

          {selectedCategory !== "All" && (
            <button
              type="button"
              onClick={() => onCategoryChange("All")}
              className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-3 py-1.5 text-xs font-semibold text-white"
            >
              {selectedCategory}
              <CloseOutlined className="text-[9px]" />
            </button>
          )}

          {selectedPrice !== "all" && (
            <button
              type="button"
              onClick={() => onPriceChange("all")}
              className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-3 py-1.5 text-xs font-semibold text-white"
            >
              {
                priceRanges.find(
                  (range) => range.value === selectedPrice
                )?.label
              }

              <CloseOutlined className="text-[9px]" />
            </button>
          )}

        </div>
      )}

      {/* Category */}
      <div className="mt-8">

        <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-400">
          Category
        </h3>

        <div className="mt-4 space-y-1">

          {/* All categories */}
          <button
            type="button"
            onClick={() => onCategoryChange("All")}
            className={`group flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-medium transition-all ${selectedCategory === "All"
                ? "bg-neutral-950 text-white"
                : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950"
              }`}
          >
            <span className="flex items-center gap-3">

              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all ${selectedCategory === "All"
                    ? "border-green-400 bg-green-400 text-neutral-950"
                    : "border-neutral-300 group-hover:border-neutral-950"
                  }`}
              >
                {selectedCategory === "All" && (
                  <CheckOutlined className="text-[10px]" />
                )}
              </span>

              All

            </span>
          </button>

          {/* Backend categories */}
          {categories.map((category) => {
            const categoryName = category.name;
            const isActive = selectedCategory === categoryName;

            return (
              <button
                key={category._id}
                type="button"
                onClick={() => onCategoryChange(categoryName)}
                className={`group flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-medium transition-all ${isActive
                    ? "bg-neutral-950 text-white"
                    : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950"
                  }`}
              >
                <span className="flex items-center gap-3">

                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all ${isActive
                        ? "border-green-400 bg-green-400 text-neutral-950"
                        : "border-neutral-300 group-hover:border-neutral-950"
                      }`}
                  >
                    {isActive && (
                      <CheckOutlined className="text-[10px]" />
                    )}
                  </span>

                  {categoryName}

                </span>

              </button>
            );
          })}

        </div>

      </div>

      {/* Divider */}
      <div className="my-7 border-t border-neutral-100" />

      {/* Price */}
      <div>

        <h3 className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-400">
          Price Range
        </h3>

        <div className="mt-4 space-y-1">

          {priceRanges.map((range) => {
            const isActive = selectedPrice === range.value;

            return (
              <button
                key={range.value}
                type="button"
                onClick={() => onPriceChange(range.value)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition-all ${isActive
                    ? "bg-neutral-50 text-neutral-950"
                    : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950"
                  }`}
              >

                <span
                  className={`h-4 w-4 rounded-full border-2 transition-all ${isActive
                      ? "border-green-500 bg-green-500 ring-4 ring-green-50"
                      : "border-neutral-300"
                    }`}
                />

                {range.label}

              </button>
            );
          })}

        </div>

      </div>

    </aside>
  );
}