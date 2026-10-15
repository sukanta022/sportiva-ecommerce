
"use client";

import {
  MinusOutlined,
  PlusOutlined,
} from "@ant-design/icons";

export default function QuantitySelector({
  quantity,
  onDecrease,
  onIncrease,
  stock = 0,
}) {
  const isOutOfStock = stock <= 0;
  const canDecrease = quantity > 1;
  const canIncrease = quantity < stock;

  return (
    <div>
      <p className="mb-3 text-sm font-bold text-neutral-950">
        Quantity
      </p>

      <div className="flex h-12 w-fit items-center overflow-hidden rounded-xl border border-neutral-200 bg-white">
        {/* Decrease */}
        <button
          type="button"
          onClick={onDecrease}
          disabled={!canDecrease || isOutOfStock}
          aria-label="Decrease quantity"
          className="flex h-full w-12 items-center justify-center text-neutral-700 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <MinusOutlined />
        </button>

        {/* Quantity */}
        <span
          aria-live="polite"
          className="flex h-full min-w-12 items-center justify-center border-x border-neutral-200 px-3 text-sm font-bold text-neutral-950"
        >
          {quantity}
        </span>

        {/* Increase */}
        <button
          type="button"
          onClick={onIncrease}
          disabled={!canIncrease || isOutOfStock}
          aria-label="Increase quantity"
          className="flex h-full w-12 items-center justify-center text-neutral-700 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <PlusOutlined />
        </button>
      </div>

      {/* Stock information */}
      <p
        className={`mt-2 text-xs font-medium ${
          isOutOfStock
            ? "text-red-600"
            : stock <= 5
              ? "text-amber-600"
              : "text-neutral-500"
        }`}
      >
        {isOutOfStock
          ? "Out of stock"
          : stock <= 5
            ? `Only ${stock} left in stock`
            : `${stock} available`}
      </p>
    </div>
  );
}
