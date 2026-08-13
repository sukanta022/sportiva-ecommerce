"use client";

import { MinusOutlined, PlusOutlined} from "@ant-design/icons";

export default function QuantitySelector({
  quantity,
  onDecrease,
  onIncrease,
}) {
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
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
          className="flex h-full w-12 items-center justify-center text-neutral-700 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <MinusOutlined />
        </button>

        {/* Quantity */}
        <span className="flex h-full min-w-12 items-center justify-center border-x border-neutral-200 px-3 text-sm font-bold text-neutral-950">
          {quantity}
        </span>

        {/* Increase */}
        <button
          type="button"
          onClick={onIncrease}
          aria-label="Increase quantity"
          className="flex h-full w-12 items-center justify-center text-neutral-700 transition-colors hover:bg-neutral-100"
        >
          <PlusOutlined />
        </button>

      </div>
    </div>
  );
}