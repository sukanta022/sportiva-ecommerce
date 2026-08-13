"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckOutlined,
  DownOutlined,
  SlidersOutlined,
} from "@ant-design/icons";

const sortOptions = [
  {
    value: "featured",
    label: "Featured",
  },
  {
    value: "price-low",
    label: "Price: Low to High",
  },
  {
    value: "price-high",
    label: "Price: High to Low",
  },
  {
    value: "rating",
    label: "Top Rated",
  },
];

export default function ProductToolbar({
  productCount,
  sortBy,
  onSortChange,
  searchTerm,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption =
    sortOptions.find((option) => option.value === sortBy) ||
    sortOptions[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const handleSortChange = (value) => {
    onSortChange(value);
    setIsOpen(false);
  };

  return (
    <div className="mb-8 flex flex-col justify-between gap-5 border-b border-neutral-200 pb-6 sm:flex-row sm:items-center">

      {/* Product count */}
      <div>
  <div className="flex flex-wrap items-center gap-3">

    <h2 className="text-lg font-black text-neutral-950">
      {searchTerm
        ? `Search results for "${searchTerm}"`
        : "All Products"}
    </h2>

    <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-bold text-neutral-500">
      {productCount}
    </span>

  </div>

  <p className="mt-1 text-xs text-neutral-400">
    {productCount === 1
      ? "1 product found"
      : `${productCount} products found`}
  </p>
</div>

      {/* Controls */}
      <div className="flex items-center gap-3">

        {/* Filter */}
        <button
          type="button"
          className="group inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-700 transition-all hover:border-neutral-950 hover:shadow-sm"
        >
          <SlidersOutlined className="transition-transform group-hover:rotate-90" />

          Filters
        </button>

        {/* Sort */}
        <div
          ref={dropdownRef}
          className="relative"
        >

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            className={`flex min-w-[190px] items-center justify-between gap-4 rounded-full border bg-white px-4 py-2.5 text-sm font-semibold transition-all ${
              isOpen
                ? "border-neutral-950 shadow-sm"
                : "border-neutral-200 hover:border-neutral-950"
            }`}
          >

            <span className="flex items-center gap-2">

              <span className="text-xs font-normal text-neutral-400">
                Sort:
              </span>

              <span className="text-neutral-950">
                {selectedOption.label}
              </span>

            </span>

            <DownOutlined
              className={`text-xs text-neutral-400 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />

          </button>

          {/* Dropdown */}
          {isOpen && (
            <div className="absolute right-0 z-50 mt-3 w-60 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl">

              <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-400">
                Sort products by
              </p>

              {sortOptions.map((option) => {
                const isSelected = sortBy === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      handleSortChange(option.value)
                    }
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm font-medium transition-colors ${
                      isSelected
                        ? "bg-neutral-950 text-white"
                        : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950"
                    }`}
                  >
                    {option.label}

                    {isSelected && (
                      <CheckOutlined className="text-xs text-green-400" />
                    )}
                  </button>
                );
              })}

            </div>
          )}

        </div>

      </div>

    </div>
  );
}