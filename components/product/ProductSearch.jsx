"use client";

import { useEffect, useState } from "react";
import {
  SearchOutlined,
  CloseOutlined,
} from "@ant-design/icons";

export default function ProductSearch({
  searchTerm,
  onSearchChange,
}) {
  const [inputValue, setInputValue] = useState(searchTerm);

  // Sync input with URL/searchTerm changes
  useEffect(() => {
    setInputValue(searchTerm);
  }, [searchTerm]);

  // Debounce search
  useEffect(() => {
    if (inputValue === searchTerm) {
      return;
    }

    const timer = setTimeout(() => {
      onSearchChange(inputValue);
    }, 400);

    return () => {
      clearTimeout(timer);
    };
  }, [
    inputValue,
    searchTerm,
    onSearchChange,
  ]);

  const handleClear = () => {
    setInputValue("");
    onSearchChange("");
  };

  return (
    <div className="relative w-full">

      {/* Search Icon */}
      <SearchOutlined
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
      />

      {/* Search Input */}
      <input
        type="text"
        value={inputValue}
        onChange={(event) => {
          setInputValue(event.target.value);
        }}
        placeholder="Search sports equipment..."
        aria-label="Search products"
        className="h-12 w-full rounded-2xl border border-neutral-200 bg-white pl-11 pr-11 text-sm font-medium text-neutral-950 outline-none transition-all placeholder:text-neutral-400 focus:border-neutral-950 focus:ring-4 focus:ring-neutral-100"
      />

      {/* Clear Search */}
      {inputValue && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
        >
          <CloseOutlined className="text-xs" />
        </button>
      )}

    </div>
  );
}